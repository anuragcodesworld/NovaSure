import React from "react";

export default function Pbody({ children, title }) {
	return (
		<section className="pbody">
			{title && <h2>{title}</h2>}
			<div className="content">{children}</div>
		</section>
	);
}
