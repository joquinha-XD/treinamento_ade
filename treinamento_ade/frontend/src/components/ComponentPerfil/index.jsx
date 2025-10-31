import "./style.css"
import logoEmpresa from "../../assets/logo/logo_sabor_do_brasil.png"

export const ComponentPerfil = () => {
    return (
        <div className="component-perfil">
            <img src={logoEmpresa} />
            <h1>Sabor do Brasil</h1>
            <div>
                <div className="likes">
                    <h5>9</h5>
                    <p>Quantidade Likes</p>
                </div>
                <div className="dislikes">
                    <h5>12</h5>
                    <p>Quantidade Dislikes</p>
                </div>
            </div>
        </div>
    )
}