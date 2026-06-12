import Header from './Header'
import Footer from './Footer'
const MainLayout = ( {children} ) => {
  return (
        <div className="min-h-screen flex flex-col bg-gray-100">
            <Header />
            <main className="flex-1 px-4 py-8 pt-16">
                {children}
            </main>
            <Footer />
        </div>
    
    
  )
}

export default MainLayout