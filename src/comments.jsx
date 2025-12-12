import React from 'react';
import style from './comments.module.sass'

function Comments({ comments }) {
	return (
		<div>
			<h2>Комментарии</h2>
			<ul>
				{comments.map((comment) => (
					<li className={style.commentUser} key={comment.id}>
						<b>{comment.author}</b>
						<br/>
						<b>{comment.text}</b>
					</li>
				))}
			</ul>
		</div>
	);
}

export default Comments