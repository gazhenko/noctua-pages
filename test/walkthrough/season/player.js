// This page has no game runtime or access to the player's field record.
;(() => {
  const byId = (id) => document.getElementById(id)
  const { chapters, parts, skip, duration } = JSON.parse(byId('catalog').textContent)
  const film = document.querySelector('video')
  const captions = film.querySelector('track')
  const cover = byId('cover')
  const comfort = byId('skip')
  const timeline = byId('timeline')
  const problem = byId('problem')
  const buttons = [...document.querySelectorAll('[data-chapter]')]
  const key = 'noctua.watch.season.60'
  const format = (time) => {
    const t = Math.floor(time)
    const two = (v) => String(v).padStart(2, '0')
    const hours = Math.floor(t / 3600)
    return (hours ? hours + ':' + two(Math.floor(t / 60) % 60) : Math.floor(t / 60)) + ':' + two(t % 60)
  }
  const bound = (t) => Math.max(0, Math.min(duration - 0.1, t))
  const chapter = (time) => chapters.findLastIndex((c) => c.time <= time + 0.015)
  const partAt = (time) => parts.findLast((p) => p.start <= time)
  // Safari can hand the playlist to the system player. Prefer explicit
  // byte-range requests on Chromium, which can otherwise fetch a whole
  // section for each six-second fragment.
  const mse = window.Hls?.isSupported()
  const native =
    !!film.canPlayType('application/vnd.apple.mpegurl') && (!mse || navigator.vendor.startsWith('Apple'))
  let stored
  try {
    stored = JSON.parse(localStorage.getItem(key))
  } catch {
    /* Private browsing or an interrupted first write. */
  }
  comfort.checked = stored?.skip === true
  const saved =
    Number.isFinite(stored?.time) && stored.time >= 3 && stored.time < duration - 3 ? stored.time : 0
  const linked = () => {
    const hash = location.hash.slice(1)
    if (/^t=\d{1,5}(\.\d+)?$/.test(hash)) return bound(Number(hash.slice(2)))
    return chapters.find((c) => c.id === hash)?.time
  }
  let resume = linked() ?? saved
  let lastWrite = 0
  let stream, direct, active, pending
  let busy = false,
    scrubbing = false,
    speed = 1,
    showing = false
  const absolute = () => (film.hidden ? resume : (pending ?? (direct?.start ?? 0) + film.currentTime))
  function remember(force = false) {
    if (!force && (film.paused || pending !== undefined || Date.now() - lastWrite < 3000)) return
    // Checking the warning on a shared link should not move a bookmark
    // until the viewer actually starts that scene.
    const time = film.hidden ? saved : film.ended && (!direct || direct === parts.at(-1)) ? 0 : absolute()
    if (!Number.isFinite(time)) return
    lastWrite = Date.now()
    try {
      localStorage.setItem(key, JSON.stringify({ time, skip: comfort.checked }))
    } catch {
      /* Viewing works without storage. */
    }
  }
  function highlight(t, open = false) {
    const i = chapter(t)
    if (i < 0) return
    if (active !== i) {
      if (active !== undefined) buttons[active].removeAttribute('aria-current')
      active = i
      buttons[i].setAttribute('aria-current', 'true')
      byId('act').textContent = 'Act ' + chapters[i].act
      byId('now').textContent = chapters[i].short
    }
    if (open) buttons[i].closest('details').open = true
    byId('start').hidden = t < 2
    if (direct && !scrubbing) {
      timeline.value = t
      byId('clock').textContent = format(t)
      timeline.setAttribute('aria-valuetext', format(t))
    }
  }
  function setCover() {
    const begin = safe(resume)
    const hint = begin
      ? (linked() === resume ? 'Play from ' : 'Resume at ') + format(begin)
      : 'Play the full walkthrough'
    cover.setAttribute('aria-label', hint)
    const p = partAt(begin)
    cover.href = p.file + (begin > p.start ? '#t=' + Number((begin - p.start).toFixed(3)) : '')
    byId('where').textContent = begin ? hint : format(duration)
    highlight(begin, true)
  }
  function framing() {
    if (film.hidden) return
    const box = film.getBoundingClientRect()
    if (box.top < 0 || box.bottom > innerHeight) film.scrollIntoView({ block: 'center' })
  }
  function safe(time) {
    const block = comfort.checked && skip.find((span) => time >= span.from && time < span.until - 0.1)
    return block ? block.until : bound(time)
  }
  function play() {
    film.play().catch((error) => {
      if (error.name === 'NotAllowedError') problem.textContent = 'Press Play in the video to continue.'
      else if (error.name === 'NotSupportedError' && !direct) fallback()
    })
  }
  function openAt(time, start, directPart) {
    const goal = safe(time)
    problem.textContent = ''
    pending = goal
    film.hidden = false
    cover.hidden = true
    direct = directPart
    byId('direct').hidden = !direct
    const activeTrack = direct ? direct.file.replace(/\.mp4$/, '.vtt') : 'english.vtt'
    if (captions.getAttribute('src') !== activeTrack) captions.src = activeTrack
    film.preload = 'metadata'
    if (direct) {
      film.src = direct.file
    } else if (native) {
      film.src = 'film.m3u8'
    } else {
      stream = new window.Hls({
        startPosition: goal,
        maxBufferLength: 22,
        maxMaxBufferLength: 38,
        backBufferLength: 20,
      })
      stream.on(window.Hls.Events.ERROR, (_event, info) => {
        if (info.fatal && !direct) fallback()
      })
      stream.loadSource('film.m3u8')
      stream.attachMedia(film)
    }
    highlight(goal, true)
    if (start) play()
  }
  function fallback() {
    if (busy || direct || film.hidden) return
    const time = safe(absolute())
    busy = true
    stream?.destroy()
    stream = null
    openAt(time, true, partAt(time))
    busy = false
  }
  function go(time, start = true) {
    const t = safe(time)
    if (film.hidden) {
      const streamable = native || mse
      openAt(t, start, streamable ? null : partAt(t))
    } else if (direct && direct !== partAt(t)) {
      openAt(t, start, partAt(t))
    } else {
      if (pending !== undefined) pending = t
      film.currentTime = t - (direct?.start ?? 0)
      if (start) play()
    }
    highlight(t, true)
  }
  function skipAhead() {
    if (film.hidden || !comfort.checked || pending !== undefined || !film.readyState) return false
    const t = absolute()
    const span = skip.find((s) => t >= s.from && t < s.until - 0.1)
    if (!span) return false
    go(span.until, !film.paused)
    return true
  }
  function start(time) {
    go(time)
    film.focus({ preventScroll: true })
    framing()
  }
  film.addEventListener('loadedmetadata', () => {
    if (pending !== undefined) {
      const t = pending - (direct?.start ?? 0)
      pending = undefined
      if (t > 0.01 && Math.abs(film.currentTime - t) > 0.08) film.currentTime = t
    }
    film.playbackRate = speed
    if (showing) captions.track.mode = 'showing'
  })
  film.textTracks.addEventListener('change', () => {
    if (pending === undefined) showing = captions.track.mode === 'showing'
  })
  film.addEventListener('ratechange', () => {
    if (pending === undefined) speed = film.playbackRate
  })
  film.addEventListener('playing', () => {
    problem.textContent = ''
    skipAhead()
  })
  film.addEventListener('seeking', skipAhead)
  film.addEventListener('seeked', () => {
    if (!skipAhead()) remember(true)
  })
  film.addEventListener('timeupdate', () => {
    if (film.hidden || pending !== undefined || skipAhead()) return
    highlight(absolute())
    remember()
  })
  film.addEventListener('pause', () => {
    if (!film.ended && !film.hidden && !busy && pending === undefined) remember(true)
  })
  film.addEventListener('ended', () => {
    if (direct && direct !== parts.at(-1)) {
      go(direct.end)
      return
    }
    remember(true)
    byId('start').hidden = false
  })
  film.addEventListener('error', () => {
    if (!film.error || busy) return
    if (!direct) fallback()
    else {
      problem.textContent = 'This section could not play. Try one of the individual videos below.'
      byId('parts').open = true
    }
  })
  comfort.addEventListener('change', () => {
    if (film.hidden) setCover()
    else skipAhead()
    remember(true)
  })
  window.addEventListener('pagehide', () => {
    if (!film.hidden) remember(true)
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !film.hidden) remember(true)
  })
  matchMedia('(orientation: landscape)').addEventListener('change', () => requestAnimationFrame(framing))
  window.addEventListener('hashchange', () => {
    const t = linked()
    if (t === undefined) return
    if (film.hidden) {
      resume = t
      setCover()
    } else go(t, !film.paused)
  })
  cover.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    start(resume)
  })
  for (const [i, button] of buttons.entries()) button.addEventListener('click', () => start(chapters[i].time))
  timeline.max = Math.floor(duration)
  timeline.addEventListener('input', () => {
    scrubbing = true
    byId('clock').textContent = format(timeline.valueAsNumber)
    timeline.setAttribute('aria-valuetext', format(timeline.valueAsNumber))
  })
  timeline.addEventListener('change', () => {
    scrubbing = false
    go(timeline.valueAsNumber, !film.paused)
  })
  byId('start').addEventListener('click', () => start(0))
  let timer
  byId('share').addEventListener('click', async () => {
    const url = new URL(location.href)
    url.hash = 't=' + Math.floor(safe(absolute()))
    const address = byId('address')
    const label = byId('share').querySelector('span')
    try {
      await navigator.clipboard.writeText(url.href)
      address.hidden = true
      clearTimeout(timer)
      label.textContent = 'Link copied'
      timer = setTimeout(() => {
        label.textContent = 'Copy link'
      }, 2200)
    } catch {
      address.hidden = false
      address.value = url.href
      address.focus()
      address.select()
    }
  })
  setCover()
  byId('comfort').hidden = false
  document.querySelector('.transport').hidden = false
})()
