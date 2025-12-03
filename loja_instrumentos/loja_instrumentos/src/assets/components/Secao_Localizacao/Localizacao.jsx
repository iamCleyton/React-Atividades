import Styles from './Localizacao.module.css'

function Localizacao () {
    return (
        <section className={Styles.fundo_transparente}>
            <div className={Styles.fundo_vermelho}>
                <div className={Styles.caixa_fundo_imagem}></div>
                <div className={Styles.caixa_fundo}>
                    <h1>Nossa Loja - Instrumentos Musicais</h1>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
                    Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Localizacao