import React from "react";

const SingleProductPage = async ({
  params,
}: {
  params: Promise<{ productId: string }>;
}) => {
  const { productId } = await params;
  return (
    <div>
      <h1>Single Product Page product id : {productId}</h1>
    </div>
  );
};

export default SingleProductPage;
