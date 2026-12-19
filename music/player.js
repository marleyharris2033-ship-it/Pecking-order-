// One unlocked context across screens. Decode only the current cue and cache
// the last two for quick trips to the garden. Leave the cinematic independent.
window.createGameScore = function(settings, save) {
  let context, current, wanted, pending, request = 0, retry = 0
  const cache = new Map()
  const enabled = () => settings.music !== false
  function fadeOut() {
    if (!current) return
    const {voice, level} = current, now = context.currentTime
    current = null
    level.gain.cancelScheduledValues(now)
    level.gain.setValueAtTime(level.gain.value, now)
    level.gain.linearRampToValueAtTime(0, now + .14)
    voice.stop(now + .15)
  }
  function wake() {
    if (!enabled() || document.hidden) return
    try {
      if (!context) {
        context = new (window.AudioContext || window.webkitAudioContext)()
        const unlock = context.createBufferSource()
        unlock.buffer = context.createBuffer(1, 1, context.sampleRate)
        unlock.connect(context.destination)
        unlock.start()
      }
      if (context.state !== 'running') context.resume().catch(()=>{})
    } catch (_) { return }
    if (wanted && !pending && !current) load(wanted, request)
  }
  async function load(name, token) {
    const job = pending = new AbortController()
    try {
      let buffer = cache.get(name)
      if (!buffer) {
        const response = await fetch('music/' + name + '.mp3', {signal:job.signal})
        if (!response.ok) throw Error(response.status)
        buffer = await context.decodeAudioData(await response.arrayBuffer())
        if (token !== request) return
        if (cache.size >= 2) cache.delete(cache.keys().next().value)
        cache.set(name, buffer)
      }
      const voice = context.createBufferSource(), level = context.createGain()
      voice.buffer = buffer
      voice.loop = name !== 'victory' && name !== 'defeat'
      voice.connect(level).connect(context.destination)
      level.gain.setValueAtTime(0, context.currentTime)
      level.gain.linearRampToValueAtTime(.63, context.currentTime + .22)
      voice.start()
      current = {voice, level}
      voice.onended = () => {voice.disconnect();level.disconnect()}
    } catch (error) {
      if (token === request) {
        console.warn('Music unavailable',name,error)
        if (!retry) retry = setTimeout(wake, 1800)
      }
    } finally { if (job === pending) pending = null }
  }
  function play(name) {
    if (name === wanted) return
    wanted = name
    request++
    clearTimeout(retry); retry = 0
    pending?.abort(); pending = null
    fadeOut()
    if (wanted) wake()
  }
  function toggle(value) {
    settings.music = value
    save()
    const track = wanted
    play(null)
    play(track)
  }
  for (const event of ['click','touchend','keydown']) document.addEventListener(event,wake,true)
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden) context?.suspend().catch(()=>{})
    else if (wanted) wake()
  })
  window.addEventListener('pageshow',()=>{if(wanted) wake()})
  return {play,toggle,enabled}
}
