const messages = document.getElementById('messages')
const form = document.getElementById('chat-form')
const input = document.getElementById('input')
form.addEventListener('submit', e=>{
  e.preventDefault()
  const text = input.value.trim()
  if(!text) return
  addMessage(text,'user')
  input.value=''
  setTimeout(()=>{const reply = botReply(text);addMessage(reply,'bot')},400)
})
function addMessage(text, who){
  const li = document.createElement('li')
  li.className = 'message '+who
  li.textContent = who==='user'?text:('Bot: '+text)
  messages.appendChild(li)
  messages.scrollTop = messages.scrollHeight
}
function botReply(text){
  const t = text.toLowerCase()
  if(t.includes('hello')||t.includes('hi')) return 'Hello! How can I help?'
  if(t.includes('time')) return new Date().toLocaleString()
  if(t.includes('help')) return 'Send any message and the bot will echo it. Try "time" or "hello".'
  return 'You said: '+text
}