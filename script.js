const allCheckBoxes = document.querySelectorAll('.check-box');
const input = document.querySelectorAll('.input');
const error = document.querySelector('.warning');
const progress = document.querySelector('.part-one');
const statuss = document.querySelector('.progress');
const description = document.querySelector('.description');
let allGoals = {};
let exist = localStorage.getItem('allGoals');

const motivation = [
    'Raise the bar by completing your goals!',
    'You take a big leep! keep going...',
    'You are very close to your milestone',
    'hurrey you become invinsible'
]


if (exist == null) {
    input.forEach((inpu) => {
        allGoals[inpu.id] = {
            userGoal: '',
            GoalState: false,
        }

    })
    localStorage.setItem('allGoals', JSON.stringify(allGoals));
}

allGoals = JSON.parse(localStorage.getItem('allGoals'));


let index = 0;

for (let key in allGoals) {

    if (allGoals[key].GoalState) {
        allCheckBoxes[index].classList.add('completedcheck');
        allCheckBoxes[index].nextElementSibling.classList.add('completed');
        allCheckBoxes[index].nextElementSibling.disabled = true;
    }
    else {
        allCheckBoxes[index].nextElementSibling.disabled = false;
    }

    index++;

}

let completedGoals = Object.values(allGoals).filter((goal) => goal.GoalState).length;

if (completedGoals > 0) {
    console.log("if", completedGoals);
    progress.classList.add('visible');
    statuss.classList.add('visible');
    progress.style.width = `${completedGoals / 3 * 100}%`;
    progress.style.height = "100%";
    statuss.innerText = `${completedGoals}/3 Completed`;
}

for (let i = 0; i <= completedGoals; i++) {
    console.log("mov");
    description.innerText = motivation[completedGoals]
}

// else {
//     console.log("else",completedGoals);
//     progress.classList.add('invisible');
//     statuss.classList.add('invisible');
// }

// progress.style.width = `${completedGoals / 3 * 100}%`;
// statuss.innerText = `${completedGoals}/3 Completed`;



allCheckBoxes.forEach((checkbox) => {

    checkbox.addEventListener('click', (e) => {

        const inputchecker = [...input].every((val) => {
            return val.value
        })

        if (inputchecker) {

            // adding style for the fist time
            checkbox.classList.toggle('completedcheck');
            checkbox.parentElement.classList.toggle('completed');


            //changing the value of goalstate
            const inputID = checkbox.nextElementSibling.id;
            allGoals[inputID].GoalState = !allGoals[inputID].GoalState;


            completedGoals = Object.values(allGoals).filter((goal) =>
                goal.GoalState
            ).length;

            console.log("insiode", completedGoals);

            if (completedGoals > 0) {
                progress.classList.add('visible');
                statuss.classList.add('visible');
                progress.style.width = `${completedGoals / 3 * 100}%`;
                progress.style.height = "100%";
                statuss.innerText = `${completedGoals}/3 Completed`;
                console.log("enter");
            }
            else {
                console.log("exit");
                progress.classList.remove('visible');
                statuss.classList.remove('visible');
            }

            for (let i = 0; i <= completedGoals; i++) {
                console.log("mov");
                description.innerText = motivation[completedGoals]
            }



            localStorage.setItem('allGoals', JSON.stringify(allGoals));


        }
        else {
            error.classList.add('visible');

        }



        let index = 0;

        for (let key in allGoals) {

            if (allGoals[key].GoalState) {

                allCheckBoxes[index].nextElementSibling.disabled = true;
            }
            else {
                allCheckBoxes[index].nextElementSibling.disabled = false;
            }

            index++;

        }


    })





})

input.forEach((inpu, index) => {



    inpu.value = allGoals[inpu.id].userGoal;

    if (allGoals[inpu.id].GoalState) {

        inpu.parentElement.classList.add('completed')
    }

    inpu.addEventListener('input', (e) => {
        allGoals[inpu.id] = {
            userGoal: inpu.value,
            GoalState: false,
        }

        if (allGoals[inpu.id].userGoal == "") {

            allCheckBoxes.forEach((check) => {

                console.log(check);
                check.classList.remove('completedcheck');
                check.parentElement.classList.remove('completed');
                check.nextElementSibling.classList.remove('completed');
                console.log(allGoals[inpu.id]);

            })

            for(let key in allGoals){

                allGoals[key].GoalState = false;
            }


            completedGoals = Object.values(allGoals).filter((goal) =>
                goal.GoalState
            ).length;

            console.log("insiode", completedGoals);

            if (completedGoals > 0) {
                progress.classList.add('visible');
                statuss.classList.add('visible');
                progress.style.width = `${completedGoals / 3 * 100}%`;
                progress.style.height = "100%";
                statuss.innerText = `${completedGoals}/3 Completed`;
                
                console.log("enter");
            }
            else {
                console.log("exit");
                progress.classList.remove('visible');
                statuss.classList.remove('visible');
            }

            for (let i = 0; i <= completedGoals; i++) {
                console.log("mov");
                description.innerText = motivation[completedGoals]
            }
            

        }

        localStorage.setItem('allGoals', JSON.stringify(allGoals));

    })



    inpu.addEventListener('focus', () => {
        error.classList.remove('visible');
    })



})
