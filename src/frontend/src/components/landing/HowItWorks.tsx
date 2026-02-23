export default function HowItWorks() {
  const steps = [
    {
      number: 1,
      title: 'Create Profile',
      description: 'Sign up and build your skill portfolio in minutes',
      icon: '/assets/generated/icon-profile.dim_128x128.png',
    },
    {
      number: 2,
      title: 'List Skills (Offer & Want)',
      description: 'Add skills you can teach and skills you want to learn',
      icon: '/assets/generated/icon-skills.dim_128x128.png',
    },
    {
      number: 3,
      title: 'Match & Trade',
      description: 'Connect with compatible learners and start exchanging',
      icon: '/assets/generated/icon-trade.dim_128x128.png',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground">Get started in three simple steps</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step) => (
            <div key={step.number} className="relative">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative">
                  <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xl">
                    {step.number}
                  </div>
                  <img src={step.icon} alt={step.title} className="w-24 h-24" />
                </div>
                <h3 className="text-xl font-semibold mt-4">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
