document.getElementById('reminderForm').addEventListener('submit', function (e) {
  e.preventDefault();

const medicineName = document.getElementById('medicineName').value;
const reminderTime = document.getElementById('reminderTime').value;

const now = new Date();
const [hour, minute] = reminderTime.split(':');
const reminderDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute);

const delay = reminderDate.getTime() - now.getTime();

if (delay < 0) {
    alert("Please choose a future time!");
    return;
}

const reminderList = document.getElementById('reminderList');
const div = document.createElement('div');
div.innerText = `⏰ Reminder set for "${medicineName}" at ${reminderTime}`;
reminderList.appendChild(div);

setTimeout(() => {
    alert(`💊 Time to take your medicine: ${medicineName}`);
},delay);
});

