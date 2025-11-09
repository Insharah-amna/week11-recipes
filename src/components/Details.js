import Image from "next/image";
import Link from "next/link";

async function Details({ id }) {
	let details = await fetch(`https://dummyjson.com/recipes/${id}`);
	details = await details.json();

	return (
		<div className="flex flex-col gap-3 bg-white text-black min-h-screen pb-8">
			<div className="flex justify-center items-center bg-zinc-100">
				<Image
					src={details.image}
					alt="recipe pic"
					className="h-[380px] w-full shadow-lg"
					height={500}
					width={500}
				/>
			</div>

			<div className="flex flex-col gap-5 px-10">
				<div className="flex justify-between items-center">
					<h2 className="text-3xl font-semibold my-2">{details.name}</h2>

					<Link href={"/"}>
						<button className="bg-green-500 text-white rounded-md px-4 py-2 shadow-md cursor-pointer hover:scale-103 transition-all ease-out">
							Go Back
						</button>
					</Link>
				</div>

				<div>
					<h3 className="text-2xl font-semibold text-gray-600 mb-1">
						Ingredients
					</h3>

					<ul className="list-disc px-8 text-gray-900">
						{details.ingredients.map((ingredient, i) => (
							<li key={i}>{ingredient}</li>
						))}
					</ul>
				</div>

				<div>
					<h3 className="text-2xl font-semibold text-gray-600 mb-1">
						Instructions
					</h3>

					<ul className="list-disc px-8 text-gray-900">
						{details.instructions.map((instruction, i) => (
							<li key={i}>{instruction}</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}

export default Details;
