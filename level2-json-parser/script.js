const parseButton = document.getElementById('parseButton');
const jsonInput = document.getElementById('jsonInput');
const result = document.getElementById('result');

function parseJsonObject(obj, level = 0) {
	let output = '';
	const indent = ' '.repeat(level);

	if (Array.isArray(obj)) {
		output += indent + 'Масив:\n';
		obj.forEach((item, index) => {
			output += indent + ` [${index}]:\n`;
			output += parseJsonObject(item, level + 2);
		});

	} else if (typeof obj === 'object' && obj !== null) {
		output += indent + "Об'єкт:\n";
		for (const key in obj) {
			if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;
			const value = obj[key];
			output += indent + ` ${key}: `;

			if (typeof value === 'object' && value !== null) {
				output += '\n' + parseJsonObject(value, level + 2);
			} else {
				output += `${value} (${typeof value})\n`;
			}
		}

	} else {
		output += indent + `${obj} (${typeof obj})\n`;
	}

	return output;
}

parseButton.addEventListener('click', () => {
	try {
		const jsonText = jsonInput.value;
		const parsedData = JSON.parse(jsonText);
		result.textContent = parseJsonObject(parsedData);
	} catch (error) {
		result.textContent = 'Помилка: введений текст не є правильним JSON.';
	}
});