import Styles from './Forms.module.css'
import Zap from '../../imagens/whats.png'
import Insta from '../../imagens/insta.png'
import Face from '../../imagens/face.png'

function Forms() {
    return(
        <section className={Styles.Fundo_forms}>
            <div className={Styles.main}>
                <form>
                    <div className={Styles.conjunto}>
                        <label>Entre com o seu nome:</label>
                        <input type='text' placeholder='Digite seu nome aqui:'></input>
                    </div>

                    <div className={Styles.conjunto}>
                        <label>Entre com o seu e-mail:</label>
                        <input type='email' placeholder='Digite seu email aqui:'></input>
                    </div>
                    
                    
                    <textarea placeholder='Faça seu pedido aqui:' rows="5" cols="40"></textarea>
                        
                    <button type='submit'>Enviar</button>
                </form>

                <div className={Styles.redes_sociais}>
                    <div className={Styles.marketing}>
                    <h2>Acesse também nossas redes sociais:</h2>
                        <div className={Styles.imagens}>
                            <img src={Zap}></img>
                            <img src={Insta}></img>
                            <img src={Face}></img>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Forms