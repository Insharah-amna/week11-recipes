import React from "react";
import Details from "@/components/Details";

async function Page({ params }) {
	params = await params;

	return <Details id={params.id} />;
}

export default Page;
