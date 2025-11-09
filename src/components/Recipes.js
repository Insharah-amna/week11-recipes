import Card from "./Card";

async function Recipes() {
	let response = await fetch("https://dummyjson.com/recipes");
	let res = await response.json();
	let recipes = res.recipes;

	return (
		<div className="text-black bg-black">
			<header className="h-22 bg-linear-to-r from-amber-300 to-orange-400 flex items-center justify-center">
				<h1 className="text-3xl font-semibold">Recipe Page</h1>
			</header>

			<div className="grid grid-cols-3 gap-6 px-20 my-8">
				{recipes.map((recipe) => {
					return (
						<Card
							key={recipe.id}
							image={recipe.image}
							name={recipe.name}
							id={recipe.id}
						/>
					);
				})}
			</div>

			<footer className="bg-amber-100 h-12 bg-linear-to-r from-amber-300/80 to-orange-400/80 flex items-center justify-center">
				<p className="font-mono text-sm">Thankyou for visiting!</p>
			</footer>
		</div>
	);
}

export default Recipes;
