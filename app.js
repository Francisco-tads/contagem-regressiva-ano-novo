const secondsContainer = document.querySelector('#seconds')
const minutesContainer = document.querySelector('#minutes')
const hoursContainer = document.querySelector('#hours')
const daysContainer = document.querySelector('#days')
const nextYearContainer = document.querySelector('#year')

const nextYear = new Date().getFullYear() + 1
const newYearTime = new Date(`january 01 ${nextYear} 00:00:00`)

nextYearContainer.textContent = nextYear

const getTimeUnit = unit => unit < 10 ? '0' + unit : unit 

const insertCountdownValues = ({ days, hours, minutes, seconds }) => {
    secondsContainer.textContent = getTimeUnit(seconds)
    minutesContainer.textContent = getTimeUnit(minutes)
    hoursContainer.textContent = getTimeUnit(hours)
    daysContainer.textContent = getTimeUnit(days)
}

const updatecountdown = () => {
    const currentTime = new Date()
    const difference = newYearTime - currentTime
    const days = Math.floor(difference / 1000 / 60 / 60 / 24)    
    const hours = Math.floor(difference / 1000 / 60 / 60) % 24
    const minutes = Math.floor(difference / 1000 / 60) % 60
    const seconds = Math.floor(difference / 1000) % 60

  
 insertCountdownValues({ days, hours, minutes, seconds })   
}

updatecountdown()
setInterval(updatecountdown, 1000)

const messageInput = document.querySelector('#message-input')
const saveMessageButton = document.querySelector('#save-message')
const customMessage = document.querySelector('#custom-message')
const savedFeedback = document.querySelector('.saved-feedback')

const savedMessage = localStorage.getItem('mensagemAnoNovo')
if (savedMessage) {
    customMessage.textContent = savedMessage
}

saveMessageButton.addEventListener('click', () => {
    const text = messageInput.value.trim()
    if (!text) {
        messageInput.focus()
        return
    }
    customMessage.textContent = text
    localStorage.setItem('mensagemAnoNovo', text)
    messageInput.value = ''
    savedFeedback.classList.add('visible')
    setTimeout(() => savedFeedback.classList.remove('visible'), 2500)
})