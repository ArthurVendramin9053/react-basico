import './App.css';

function Cabecalho() {
  return <nav class="navbar bg-body-tertiary">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">
      <img src="./logolixo.png" alt="Logo" width="30" height="24" class="d-inline-block align-text-top"/>
      Sacos de Lixo Premium
    </a>
  </div>
  <br/><br/><br/>
</nav>; 
}

function Titulo() {
  return (
    <>
    <br/><br/>
      <h2>Sacos de Lixo Premium</h2>
      <p>
        Oferecemos uma variedade de sacos de lixo para sua casa, cumprindo com as 
        normas mais exigentes de resistência, usabilidade e praticidade
      </p>
      <br/>
    </>
  );
}


function Card() {
  return <div class="row row-cols-1 row-cols-md-3 g-4">
  <div class="col">
    <div class="card h-100">
        <div class="card-body">
        <h5 class="card-title">Mais praticidade</h5>
        <p class="card-text">Nossos sacos de lixo vem com um sistema de abertura rápida.</p>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card h-100">
      <div class="card-body">
        <h5 class="card-title">Durabilidade</h5>
        <p class="card-text">Usamos materiais de alta qualidade para garantir uma maior resistência ao armazenar o seu lixo</p>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card h-100">
      <div class="card-body">
        <h5 class="card-title">Grande variedade</h5>
        <p class="card-text">Temos uma ampla variedade de sacos de lixo, variando de cor, brilho, tamanho e estampas.</p>
      </div>
    </div>
  </div>
  <div class="col">
  </div>
</div>
}

function Carrossel(){
  return <div id="carouselExample" className="carousel slide">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="./Carrossel1.png" class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src="./Carrossel2.png" class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src="./Carrossel3.png" class="d-block w-100" alt="..."/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>


}

function Botao() {
  return <div className="botao-container">
<button type="button" class="btn btn-primary btn-lg">Saiba mais</button>
  </div>;
}


function App() {
  return (
    <>
      <div className="header-container">
        <Cabecalho/>
      </div>

      <div className="conteudo-container">
        <Titulo/>
        <Carrossel/>
        <Card/>
        <Botao/>
      </div>
    </>
  );
}


export default App;