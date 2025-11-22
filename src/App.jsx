import { ContextData, Data } from './contextAPI/ContextDatas'

import Footer from './components/Footer'
import Greeting from './components/Greeting'
import Header from './components/Header'
import MainComponent from './components/MainComponent'
import ShoppingList from './components/ShoppingList'
import Todos from './components/Todos'
import { Bcomponent } from './contextAPI/Bcomponent'
import { AComponent } from './contextAPI/AComponent'
import UserProfile from './contextAPI/UserProfile'
import { UserDetailsProvider } from './contextAPI/UserContext'

function App() {
  const name1 = "Narayan"  
  const age = 26
  return (
    <>
    <ContextData.Provider value={name1} >
      <Data.Provider value={age}>
       <AComponent />        {/*  with useContext hook */}
      {/* <Bcomponent /> */} {/*   without useContext hook [old way]*/}
      </Data.Provider>
      <UserDetailsProvider>
       <UserProfile />
      </UserDetailsProvider>
      <Header />
      <ShoppingList />
      <MainComponent />
      <Todos />
      <Greeting />
      <Footer />
    </ContextData.Provider>
    </>
  )
}

export default App
