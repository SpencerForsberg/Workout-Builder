// Workout Generator JavaScript for GitHub Pages
// This is a client-side only version - for full functionality, deploy the Python backend

let currentProgram = null;

// Limit priority muscles to 3
document.querySelectorAll('.priority-muscle').forEach(checkbox => {
    checkbox.addEventListener('change', () => {
        const checked = document.querySelectorAll('.priority-muscle:checked');
        if (checked.length > 3) {
            checkbox.checked = false;
            alert('You can only select up to 3 priority muscles');
        }
    });
});

// Update splits when days change
const splits = {
    '2': ['Full Body A/B'],
    '3': ['Full Body', 'Full/Upper/Lower', 'Full/Chest-Quads-Hams/Lats-Glutes-Shoulders'],
    '4': ['Upper/Lower', 'Push/Pull'],
    '5': ['Upper/Lower/Push/Pull/Legs', 'Chest-Back/Legs/Shoulders-Arms/Chest-Quads/Back-Glutes-Hams', 'Push/Pull/Legs/Upper/Lower'],
    '6': ['Push/Pull/Legs', 'Chest/Back/Legs/Shoulders-Arms/Chest-Quads/Back-Glutes-Hams', 'Chest-Tris/Back-Bis/Legs/Shoulders/Chest-Quads/Back-Hams-Glutes']
};

document.getElementById('days').addEventListener('change', (e) => {
    const days = e.target.value;
    const splitSelect = document.getElementById('split');
    
    if (!days) {
        splitSelect.disabled = true;
        splitSelect.innerHTML = '<option value="">Select days first...</option>';
        return;
    }
    
    splitSelect.disabled = false;
    splitSelect.innerHTML = '<option value="">Select a split...</option>';
    
    splits[days].forEach(split => {
        const option = document.createElement('option');
        option.value = split;
        option.textContent = split;
        splitSelect.appendChild(option);
    });
});

// Handle form submission
document.getElementById('workout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const days = parseInt(document.getElementById('days').value);
    const split = document.getElementById('split').value;
    
    const equipment = Array.from(document.querySelectorAll('input[type="checkbox"]:not(.priority-muscle):checked'))
        .map(cb => cb.value);
    
    const priorityMuscles = Array.from(document.querySelectorAll('.priority-muscle:checked'))
        .map(cb => cb.value);
    
    if (!days || !split || equipment.length === 0) {
        alert('Please fill in all required fields');
        return;
    }
    
    generateProgram(days, split, equipment, priorityMuscles);
});

function generateProgram(days, split, equipment, priorityMuscles) {
    const program = {
        days,
        split,
        equipment,
        priority_muscles: priorityMuscles,
        rest_schedule: getRestSchedule(days),
        workouts: getMockWorkouts(days)
    };
    
    currentProgram = program;
    displayProgram(program);
    
    document.getElementById('results').style.display = 'block';
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
}

function getRestSchedule(days) {
    const schedules = {
        2: [
            {day: 'Monday', activity: 'Train - Day 1'},
            {day: 'Tuesday', activity: 'Rest'},
            {day: 'Wednesday', activity: 'Rest'},
            {day: 'Thursday', activity: 'Train - Day 2'},
            {day: 'Friday', activity: 'Rest'},
            {day: 'Saturday', activity: 'Rest'},
            {day: 'Sunday', activity: 'Rest'}
        ],
        3: [
            {day: 'Monday', activity: 'Train - Day 1'},
            {day: 'Tuesday', activity: 'Rest'},
            {day: 'Wednesday', activity: 'Train - Day 2'},
            {day: 'Thursday', activity: 'Rest'},
            {day: 'Friday', activity: 'Train - Day 3'},
            {day: 'Saturday', activity: 'Rest'},
            {day: 'Sunday', activity: 'Rest'}
        ],
        4: [
            {day: 'Monday', activity: 'Train - Day 1 (Upper/Push)'},
            {day: 'Tuesday', activity: 'Train - Day 2 (Lower/Pull)'},
            {day: 'Wednesday', activity: 'Rest'},
            {day: 'Thursday', activity: 'Train - Day 3 (Upper/Push)'},
            {day: 'Friday', activity: 'Train - Day 4 (Lower/Pull)'},
            {day: 'Saturday', activity: 'Rest'},
            {day: 'Sunday', activity: 'Rest'}
        ],
        5: [
            {day: 'Monday', activity: 'Train - Day 1'},
            {day: 'Tuesday', activity: 'Train - Day 2'},
            {day: 'Wednesday', activity: 'Train - Day 3'},
            {day: 'Thursday', activity: 'Train - Day 4'},
            {day: 'Friday', activity: 'Train - Day 5'},
            {day: 'Saturday', activity: 'Rest'},
            {day: 'Sunday', activity: 'Rest'}
        ],
        6: [
            {day: 'Monday', activity: 'Train - Day 1'},
            {day: 'Tuesday', activity: 'Train - Day 2'},
            {day: 'Wednesday', activity: 'Train - Day 3'},
            {day: 'Thursday', activity: 'Rest'},
            {day: 'Friday', activity: 'Train - Day 4'},
            {day: 'Saturday', activity: 'Train - Day 5'},
            {day: 'Sunday', activity: 'Train - Day 6'}
        ]
    };
    
    return schedules[days] || schedules[3];
}

function getMockWorkouts(days) {
    const workouts = [];
    const exercisePool = [
        {name: 'Barbell Bench Press', sets: 3, reps: '5-8', type: 'compound', primary_muscle: 'chest', 
         variations: ['Dumbbell Bench Press', 'Machine Chest Press', 'Push-ups']},
        {name: 'Barbell Rows', sets: 3, reps: '6-10', type: 'compound', primary_muscle: 'upper_back',
         variations: ['Dumbbell Rows', 'Cable Rows', 'T-Bar Rows']},
        {name: 'Barbell Squats', sets: 3, reps: '5-8', type: 'compound', primary_muscle: 'quads',
         variations: ['Leg Press', 'Front Squats', 'Goblet Squats']},
        {name: 'Romanian Deadlifts', sets: 3, reps: '6-10', type: 'compound', primary_muscle: 'hamstrings',
         variations: ['Leg Curls', 'Good Mornings', 'Single Leg Deadlifts']},
        {name: 'Overhead Press', sets: 3, reps: '6-10', type: 'compound', primary_muscle: 'front_delts',
         variations: ['Dumbbell Shoulder Press', 'Arnold Press']},
        {name: 'Lateral Raises', sets: 3, reps: '10-12', type: 'isolation', primary_muscle: 'side_delts',
         variations: ['Cable Lateral Raises', 'Machine Lateral Raises']},
        {name: 'Lat Pulldowns', sets: 3, reps: '8-12', type: 'compound', primary_muscle: 'lats',
         variations: ['Pull-ups', 'Band Assisted Pull-ups']},
        {name: 'Dumbbell Curls', sets: 3, reps: '10-12', type: 'isolation', primary_muscle: 'biceps',
         variations: ['Barbell Curls', 'Hammer Curls', 'Cable Curls']},
        {name: 'Tricep Pushdowns', sets: 3, reps: '10-12', type: 'isolation', primary_muscle: 'triceps',
         variations: ['Overhead Tricep Extension', 'Rope Pushdowns']},
        {name: 'Hip Thrusts', sets: 3, reps: '8-12', type: 'compound', primary_muscle: 'glutes',
         variations: ['Glute Bridges', 'Cable Pull-Throughs']}
    ];
    
    for (let i = 1; i <= days; i++) {
        const exercisesForDay = exercisePool.slice((i-1) * 5 % 8, ((i-1) * 5 % 8) + 5);
        workouts.push({
            day: i,
            target_muscles: ['chest', 'back', 'legs', 'shoulders'],
            score: 22.5,
            exercises: exercisesForDay
        });
    }
    
    return workouts;
}

function displayProgram(program) {
    let html = `
        <div class="note">
            <strong>🎯 Your Program is Ready!</strong> Review the exercises below. Click on alternative exercises to swap them out before exporting.
        </div>
        
        <div class="rest-schedule">
            <h3>📅 Recommended Weekly Schedule</h3>
    `;
    
    program.rest_schedule.forEach(({day, activity}) => {
        const isRest = activity === 'Rest';
        html += `
            <div class="schedule-day">
                <strong>${day}</strong>
                <span class="${isRest ? 'rest-day' : ''}">${activity}</span>
            </div>
        `;
    });
    
    html += '</div>';
    
    program.workouts.forEach(workout => {
        html += `
            <div class="workout-card">
                <h3>Day ${workout.day} Workout</h3>
                <p class="exercise-details">Score: ${workout.score}</p>
                <div style="margin-top: 15px;">
        `;
        
        workout.exercises.forEach((exercise, idx) => {
            html += `
                <div class="exercise-item" id="exercise-${workout.day}-${idx}">
                    <div class="exercise-header">
                        <span class="exercise-name">${exercise.name}</span>
                        <span class="exercise-details">${exercise.sets} sets × ${exercise.reps} reps</span>
                    </div>
                    <div class="exercise-details">
                        ${exercise.type.charAt(0).toUpperCase() + exercise.type.slice(1)} • ${exercise.primary_muscle.replace('_', ' ')}
                    </div>
                    <div class="variations">
                        <small style="color: #666;">Alternatives:</small><br>
                        ${exercise.variations.map(v => 
                            `<button class="variation-btn" onclick="swapExercise(${workout.day}, ${idx}, '${v}')">${v}</button>`
                        ).join('')}
                    </div>
                </div>
            `;
        });
        
        html += '</div></div>';
    });
    
    html += `
        <div class="export-buttons">
            <button class="export-btn" onclick="exportToJSON()">📋 Save as JSON</button>
            <button class="export-btn" onclick="printProgram()">🖨️ Print Program</button>
        </div>
    `;
    
    document.getElementById('results').innerHTML = html;
}

function swapExercise(day, exerciseIdx, newExerciseName) {
    const workout = currentProgram.workouts.find(w => w.day === day);
    if (workout) {
        workout.exercises[exerciseIdx].name = newExerciseName;
        displayProgram(currentProgram);
    }
}

function exportToJSON() {
    const dataStr = JSON.stringify(currentProgram, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'workout_program.json';
    link.click();
}

function printProgram() {
    window.print();
}
