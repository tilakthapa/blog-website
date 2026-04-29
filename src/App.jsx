import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import PostsByCategory from './pages/PostsByCategory'
import Search from './components/Search'
import SearchResult from './pages/SearchResult'
import Article from './pages/Article'
import Loading from './components/Loading'
import { useMyContext } from './context/store'
import Pagination from './components/Pagination'
import NotFound from './components/NotFound'

function App() {
  const { loading, totalPage } = useMyContext()

  return (
    <div className="app flex flex-col min-h-screen bg-gray-50">
      {loading && <Loading />}
      <Header />
      <Search />

      <main className="flex container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/posts/:slug" element={<PostsByCategory />} />
          <Route path="/search/:slug" element={<SearchResult />} />
          <Route path="/article/:slug" element={<Article />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Pagination totalPage={totalPage} />
      <Footer />
    </div>
  )
}

export default App
