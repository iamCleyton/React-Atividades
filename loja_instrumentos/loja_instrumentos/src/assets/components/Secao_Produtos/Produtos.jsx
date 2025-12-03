import Styles from './Produtos.module.css'
import Guitarrinha from '../../../../src/assets/imagens/guitarrinha.jpg'
function Produtos() {
    return (
        <section className={Styles.fundo_branco}>
                <div className={Styles.colecao_pedidos}>
                    <div className={Styles.pedido}><img src={Guitarrinha} alt="guitarrinha" /><p>Violão Yahama C70 II CLÁSSICO NYLON ACÚSTICO NATURAL BRILHANTE</p><h3>R$ 989,50</h3></div>
                    <div className={Styles.pedido}><img src={Guitarrinha} alt="guitarrinha" /><p>Violão Yahama C70 II CLÁSSICO NYLON ACÚSTICO NATURAL BRILHANTE</p><h3>R$ 989,50</h3></div>
                    <div className={Styles.pedido}><img src={Guitarrinha} alt="guitarrinha" /><p>Violão Yahama C70 II CLÁSSICO NYLON ACÚSTICO NATURAL BRILHANTE</p><h3>R$ 989,50</h3></div>
                    <div className={Styles.pedido}><img src={Guitarrinha} alt="guitarrinha" /><p>Violão Yahama C70 II CLÁSSICO NYLON ACÚSTICO NATURAL BRILHANTE</p><h3>R$ 989,50</h3></div>
                </div>
        </section>
    )
}

export default Produtos