import React from 'react';

function Popularity({ count }) {
	let result = null;

	if(count === 0) {
		result =  <p> 1⭐ Будте первым. Поделитесь впечатлениями</p>;
	}
	if(count > 5) {
		result = <p style={{ color: "green" }}> 😎 Проверенный товар </p>;
 	}
	return result;
}

export default Popularity;