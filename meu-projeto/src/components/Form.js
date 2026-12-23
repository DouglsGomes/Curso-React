import { useState } from 'react'

function Form(){
    function submissao(e){
        e.preventDefault()
        console.log(name)
      console.log('Submissão concluida é isso')
    }

    const [name, setName] = useState()

    return(
        <div>
            <h1>Meu Cadastro</h1>
            <form onSubmit={submissao}>
               <div>
                <label htmlFor="name">nome: </label>
                <input type="text" id="name" name= "name"placeholder="Digite o seu nome: " onChange={(e)=> setName(e.target.value)}/>

               </div>
               <div>
                  <label htmlFor="password">Senha: </label>
                <input type="text" id="passsword" name="password" placeholder="Digite a sua senha "/>
               </div>
               <div>
                <input type="submit" value="Cadastrar" />
               </div>
            </form>
        </div>
    )
        
}

export default Form