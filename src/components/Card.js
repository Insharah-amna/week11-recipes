import Image from "next/image";
import Link from "next/link";

const Card = ({ image, name, id }) => {
	return (
		<Link href={`details/${id}`}>
			<div className="flex flex-col justify-center items-center gap-3 p-6 rounded-md bg-white cursor-pointer hover:scale-103 transition-all ease-in">
				<Image
					src={image}
					alt="food pic"
					className="rounded-full w-30 h-30"
					height={200}
					width={200}
				/>

				<h3 className="text-lg font-semibold">{name}</h3>
			</div>
		</Link>
	);
};

export default Card;
