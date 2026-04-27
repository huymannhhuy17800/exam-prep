import { features } from '../resources/features'

const Home = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-100 p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Exam Learning Platform</h1>
                    <p className="text-xl text-gray-600">Select what you want to do</p>
                </div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {features.map((feature) => (
                        <FeatureCard key={feature.id} feature={feature} />
                    ))}
                </div>

                {/* Footer */}
                <div className="text-center text-gray-600">
                    <p className="text-sm">Choose a quiz above to begin testing your knowledge</p>
                </div>
            </div>
        </div>
    )
}

const FeatureCard = ({ feature }: { feature: any }) => {
    return (
        <div className={`bg-linear-to-br ${feature.color} rounded-2xl shadow-lg p-8 h-full transform transition-all duration-300 hover:shadow-2xl hover:scale-105 cursor-pointer`}>
            <div className="text-white">
                <h2 className="text-3xl font-bold mb-3">{feature.name}</h2>
                <p className="text-lg mb-6 opacity-90">{feature.description}</p>
                <div className="flex items-center justify-between">
                    <span className="text-2xl group-hover:translate-x-2 transition-transform duration-300">
                        →
                    </span>
                </div>
            </div>
        </div>
    )
}

export default Home