import React from 'react'
import './styles/app.css'
import ProductPage from "./product-page";
import { product } from "./mock";

function App() {
	
    const [count, setCount] = React.useState(0);
    return (
        <div className="app">
            <ProductPage className={ProductPage} product={product}/>
            <div className="features">
                <h2>Cборка</h2>
                <ul>
                    <li>React 18 + Webpack 5</li>
                    <li>Горячая перезагрузка (HMR)</li>
                    <li>Поддержка CSS, SCSS, Sass</li>
                    <li>Babel для JSX и ES6+</li>
                    <li>Dev-сервер с автообновлением</li>
                </ul>
            </div>
        </div>
    );
}

export default App;