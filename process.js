const ul = document.querySelector('#books');
const ulStudents = document.querySelector('#students');

const fetchdata = async () => {
    const response = await fetch('http://127.0.0.1:5000/book/all');
    const data = await response.json();

    return data;
}

fetchdata().then(data => {
    data.message.forEach((book) => {
        const li = document.createElement('li');
        li.innerText = book.title;

        ul.appendChild(li);
    });
});


const fetchdatstudents = async () => {
    const response = await fetch('http://127.0.0.1:5000/student/all');
    const data = await response.json();
    
    return data;
}

fetchdatastudents().then(data => {
    data.message.forEach((student) => {
        const li = document.createElement('li');
        li.innerText = student.name;

        ulStudents.appendChild(li);
    });
});




