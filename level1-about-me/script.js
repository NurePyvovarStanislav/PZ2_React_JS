fetch("data.json")
	.then(response => response.json())
	.then(person => {
		const container = document.getElementById("profile");

		const nameElement = document.createElement("p");
		nameElement.textContent = "Ім'я: " + person.name;

		const ageElement = document.createElement("p");
		ageElement.textContent = "Вік: " + person.age;

		const hobbiesTitle = document.createElement("p");
		hobbiesTitle.textContent = "Хобі:";

		const hobbiesList = document.createElement("ul");

		person.hobbies.forEach(hobby => {
			const item = document.createElement("li");
			item.textContent = hobby;
			hobbiesList.appendChild(item);
		});

		container.appendChild(nameElement);
		container.appendChild(ageElement);
		container.appendChild(hobbiesTitle);
		container.appendChild(hobbiesList);
	})
	.catch(error => {
		console.log("Помилка завантаження JSON:", error);
	});