const {
  education: { university },
  address: {
    city,
    coordinates: { latitude },
  },
  contacts: { email: userEmail },
  hobbies: [, secondHobbie],
  family: {
    children: [{ name: firstChildName }],
  },
} = user;

// Перевірка даних через вивід в консоль
console.log(university);
console.log(city);
console.log(latitude);
console.log(userEmail);
console.log(secondHobbie);
console.log(firstChildName);
