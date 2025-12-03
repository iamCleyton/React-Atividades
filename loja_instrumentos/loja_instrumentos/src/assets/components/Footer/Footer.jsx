import Styles from "./Footer.module.css"
import Zap from '../../imagens/whats.png'
import Insta from '../../imagens/insta.png'
import Face from '../../imagens/face.png'

function Footer(){
    return(
        <footer>
            <div className={Styles.titulos}>
                <h1>Nossa Loja - Instrumentos Musicais</h1>
                <p>Rua Tito, 54 - Lapa <br/> São Paulo - Brasil</p>
            </div>

            <div className={Styles.imagens_footer}>
                <img src={Zap}></img>
                <img src={Insta}></img>
                <img src={Face}></img>
            </div>
        </footer>
    )
}

export default Footer