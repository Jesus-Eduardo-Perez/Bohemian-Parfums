
import React, { useEffect, useState } from "react";
import FrontPage from "../Assets/FrontPage.jpg";
import Styles from "../css_components/Home.module.css";
import ProductSection from "../components/ProductSection/ProductSection";
import { getProducts } from "../services/productService";

function Home() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getProducts();
                setProducts(data);

            } catch (error) {
                console.error("Error al cargar los productos:", error);
                setError("No fue posible cargar los productos. Intenta nuevamente.");

            } finally {
                setLoading(false);
            }
        };

        loadProducts();
    }, []);

    return (
        <div className={Styles.container}>
            <section className={Styles.front_container}>
                <img src={FrontPage} alt="Front Page" />

                <div className={Styles.front_text}>
                    <h1>Poza Rica</h1>
                    <p>Descubre nuestro catálogo</p>
                    <p>de perfumes Árabes y de</p>
                    <p>Diseñador 100% Originales.</p>
                </div>
            </section>

            {loading && (
                <p>Cargando productos...</p>
            )}

            {error && (
                <p>{error}</p>
            )}

            {!loading && !error && products.length > 0 && (
                <ProductSection
                    subtitle="Perfumes"
                    title="Perfumes más vendidos"
                    products={products}
                />
            )}

            {!loading && !error && products.length === 0 && (
                <p>No hay productos disponibles por el momento.</p>
            )}
        </div>
    );
}

export default Home;
