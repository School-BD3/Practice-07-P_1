// СИСТЕМА УПРАВЛІННЯ СТУДЕНТАМИ

const readline = require("readline");

// Початкові дані
let students = [
  { name: "Ivan", age: 20, gpa: 85, faculty: "CS" },
  { name: "Anna", age: 22, gpa: 92, faculty: "Math" },
  { name: "Oleg", age: 19, gpa: 70, faculty: "CS" },
  { name: "Maria", age: 21, gpa: 88, faculty: "Physics" }
];

// ФУНКЦІЇ РОБОТИ ЗІ СТУДЕНТАМИ

// Додавання студента
const addStudent = (name, age, gpa, faculty) => {
  if (!name || age <= 0 || gpa < 0 || gpa > 100) {
    console.log("Некоректні дані");
    return;
  }

  students.push({ name, age, gpa, faculty });
  console.log("Студента додано");
};

// Фільтрація студентів
const filterStudents = (faculty, minGpa) => {
  return students.filter(
    s => s.faculty === faculty && s.gpa >= minGpa
  );
};

// СОРТУВАННЯ

// Bubble Sort
const bubbleSort = (arr, key, asc = true) => {
  let comparisons = 0;
  let result = [...arr];

  for (let i = 0; i < result.length; i++) {
    for (let j = 0; j < result.length - i - 1; j++) {
      comparisons++;
      if (
        asc
          ? result[j][key] > result[j + 1][key]
          : result[j][key] < result[j + 1][key]
      ) {
        [result[j], result[j + 1]] = [result[j + 1], result[j]];
      }
    }
  }

  return { result, comparisons };
};

// Quick Sort
const quickSort = (arr, key, asc = true, stats = { comparisons: 0 }) => {
  if (arr.length <= 1) return arr;

  const pivot = arr[0];
  const left = [];
  const right = [];

  for (let i = 1; i < arr.length; i++) {
    stats.comparisons++;
    if (
      asc
        ? arr[i][key] < pivot[key]
        : arr[i][key] > pivot[key]
    ) {
      left.push(arr[i]);
    } else {
      right.push(arr[i]);
    }
  }

  return [
    ...quickSort(left, key, asc, stats),
    pivot,
    ...quickSort(right, key, asc, stats)
  ];
};

// СТАТИСТИКА

const getStats = () => {
  if (students.length === 0) {
    console.log("Немає студентів");
    return;
  }

  const count = students.length;

  const avgGpa =
    students.reduce((sum, s) => sum + s.gpa, 0) / count;

  const top3 = [...students]
    .sort((a, b) => b.gpa - a.gpa)
    .slice(0, 3);

  const facultyStats = students.reduce((acc, s) => {
    acc[s.faculty] = (acc[s.faculty] || 0) + 1;
    return acc;
  }, {});

  console.log("Статистика:");
  console.log("Кількість:", count);
  console.log("Середній GPA:", avgGpa.toFixed(2));
  console.log("Топ 3:", top3);
  console.log("Розподіл по факультетах:", facultyStats);
};

// ПОРІВНЯННЯ СОРТУВАНЬ

const generateRandomStudents = (n) => {
  return Array.from({ length: n }, (_, i) => ({
    name: `Student${i}`,
    age: Math.floor(Math.random() * 10) + 18,
    gpa: Math.floor(Math.random() * 100),
    faculty: ["CS", "Math", "Physics"][Math.floor(Math.random() * 3)]
  }));
};

const compareSorts = (n) => {
  const data = generateRandomStudents(n);

  console.log(`\n--- Тест для ${n} елементів ---`);

  // Bubble Sort
  let start = Date.now();
  const bubble = bubbleSort(data, "gpa");
  let timeBubble = Date.now() - start;

  // Quick Sort
  let stats = { comparisons: 0 };
  start = Date.now();
  quickSort(data, "gpa", true, stats);
  let timeQuick = Date.now() - start;

  console.log("Bubble Sort:", timeBubble, "мс,", bubble.comparisons, "порівнянь");
  console.log("Quick Sort:", timeQuick, "мс,", stats.comparisons, "порівнянь");
};

// МЕНЮ

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const menu = () => {
  console.log(`
1. Показати студентів
2. Додати студента
3. Фільтрація
4. Статистика
5. Сортування (Bubble Sort)
6. Порівняння сортувань
0. Вихід
`);

  rl.question("Ваш вибір: ", (choice) => {
    switch (choice) {
      case "1":
        console.log(students);
        menu();
        break;

      case "2":
        rl.question("Ім'я: ", name => {
          rl.question("Вік: ", age => {
            rl.question("GPA: ", gpa => {
              rl.question("Факультет: ", faculty => {
                addStudent(name, +age, +gpa, faculty);
                menu();
              });
            });
          });
        });
        break;

      case "3":
        rl.question("Факультет: ", f => {
          rl.question("Мінімальний GPA: ", g => {
            console.log(filterStudents(f, +g));
            menu();
          });
        });
        break;

      case "4":
        getStats();
        menu();
        break;

      case "5":
        console.log(bubbleSort(students, "gpa").result);
        menu();
        break;

      case "6":
        compareSorts(100);
        compareSorts(1000);
        compareSorts(5000);
        menu();
        break;

      case "0":
        rl.close();
        break;

      default:
        console.log("Невірний вибір");
        menu();
    }
  });
};

menu();