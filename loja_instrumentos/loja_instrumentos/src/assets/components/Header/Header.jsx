import Styles from '../Header/Header.module.css'

function Header() {
    return(
        <header className={Styles.fundo_imagem_background}>
            <div className={Styles.fundo_header}>
                <div className={Styles.menu}>
                    <a href="#">Home</a> 
                    <a href="#">Quem Somos</a> 
                    <a href="#">Instrumentos</a> 
                    <a href="#">Endereço</a> 
                    <a href="#">Contato</a> 
                </div>
            </div>
            <section className={Styles.fundo_transparente}>
                <div className={Styles.fundo_vermelho}>
                    <div className={Styles.caixa_fundo}>
                        <h1>Nossa Loja - Instrumentos Musicais</h1>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
                            Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
                            when an unknown printer took a galley of type and scrambled it to make a type 
                            specimen book. It has survived not only five centuries, but also the leap into 
                            electronic typesetting, remaining essentially unchanged. It was popularised in the 
                            1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more 
                            recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                    </div>
                    <div className={Styles.caixa_fundo_imagem}></div>
                </div>
            </section>
        </header>
    )
}

export default Header