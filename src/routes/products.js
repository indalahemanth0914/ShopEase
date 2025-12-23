import content from '../data/content.json'


export const loadProductById = ({params}) => {
    const productId = Number(params.productId)
    const product = content.products?.find((product) => product.id === productId)
    console.log(product)
    return product;
}

