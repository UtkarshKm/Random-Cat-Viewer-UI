import { useState } from "react";

function RandomCat() {
	const [cat, setCat] = useState(null);
	const [loading, setLoading] = useState(false);

	async function fetchCat() {
		setLoading(true);
		const url = "https://api.freeapi.app/api/v1/public/cats/cat/random";
		const options = { method: "GET", headers: { accept: "application/json" } };

		try {
			const response = await fetch(url, options);
			const data = await response.json();
			console.log(data.data);
			setCat(data.data);
		} catch (error) {
			console.error(error);
		} finally {
			setLoading(false);
		}
	}

	const temps = cat?.temperament?.split(",").map((t) => t.trim()) || [];
	return (
		<>
			<h1>Random Cat Viewer</h1>
			<section>
				<button onClick={fetchCat}>Get Random Cat</button>
				{loading && <p>Loading...</p>}
				{cat && (
					<div>
						<h2> Name : {cat.name}</h2>
						<p> {cat.description} </p>

						{temps.length > 0 && (
							<>
								<h3>Temperament</h3>
								<ul>
									{temps.map((t, i) => (
										<li key={i}>{t}</li>
									))}
								</ul>
							</>
						)}

						<div className="cat-meta">
							<div className="cat-image">
								<img
									src={cat.image}
									alt={cat.name + " image"}
									loading="lazy"
								/>
							</div>

							<div className="cat-info">
								<p>
									<strong>Origin:</strong> {cat.origin || cat.country_code}
								</p>
								<p>
									<strong>Life span:</strong> {cat.life_span}
								</p>
								<p>
									<strong>Weight:</strong> {cat.weight?.metric} kg (
									{cat.weight?.imperial})
								</p>

								<div className="cat-stats">
									<div>
										<strong>Adaptability:</strong> {cat.adaptability}
									</div>
									<div>
										<strong>Affection:</strong> {cat.affection_level}
									</div>
									<div>
										<strong>Energy:</strong> {cat.energy_level}
									</div>
									<div>
										<strong>Intelligence:</strong> {cat.intelligence}
									</div>
									<div>
										<strong>Social needs:</strong> {cat.social_needs}
									</div>
								</div>

								<div className="cat-links">
									{cat.cfa_url && (
										<a
											href={cat.cfa_url}
											target="_blank"
											rel="noreferrer"
										>
											CFA
										</a>
									)}
									{cat.vetstreet_url && (
										<a
											href={cat.vetstreet_url}
											target="_blank"
											rel="noreferrer"
										>
											Vetstreet
										</a>
									)}
									{cat.wikipedia_url && (
										<a
											href={cat.wikipedia_url}
											target="_blank"
											rel="noreferrer"
										>
											Wikipedia
										</a>
									)}
								</div>
							</div>
						</div>
					</div>
				)}
			</section>
		</>
	);
}

export default RandomCat;
