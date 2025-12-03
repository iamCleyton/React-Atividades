import Header from './assets/components/Header/Header'
import Styles from './App.module.css'
import Produtos from './assets/components/Secao_Produtos/Produtos'
import Localizacao from './assets/components/Secao_Localizacao/Localizacao'
import Forms from './assets/components/Secao_Forms/Forms'
import Footer from './assets/components/Footer/Footer'
function App() {


  return (
    <>
      <div className={Styles.fundo_imagem_background}>
          <Header />
          <Produtos />
          <Localizacao />
          <Forms />
          <Footer />
      </div>
    </>
  )
}

export default App
