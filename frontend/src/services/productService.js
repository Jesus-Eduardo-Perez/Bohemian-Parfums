
import api from "./api";

const API_BASE_URL =
    process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// Obtenemos el dominio del backend, sin la parte /api.
const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

// Convierte la ruta de imagen del backend en una URL completa.
const getImageUrl = (imagePath) => {
    if (!imagePath) return null;

    // Si ya es una URL completa, la conservamos.
    if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
        return imagePath;
    }

    return `${API_ORIGIN}${imagePath}`;
};

// Adaptamos los datos recibidos para nuestros componentes React.
const formatProduct = (product) => ({
    ...product,
    price: Number(product.price),
    image: getImageUrl(product.main_image)
});

export const getProducts = async () => {
    const response = await api.get("/products");

    return response.data.data.map(formatProduct);
};

export const getProductBySlug = async (slug) => {
    const response = await api.get(`/products/${slug}`);

    return response.data.data;
};
