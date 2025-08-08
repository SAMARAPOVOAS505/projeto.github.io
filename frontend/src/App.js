import React, { useState } from 'react';
import { ArrowRight, Globe, TrendingUp, Shield, Zap, Code, Smartphone, Star, Check, Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Input } from './components/ui/input';
import { Textarea } from './components/ui/textarea';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-lg z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">Z</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Zentech
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-blue-600 transition-colors">Início</button>
              <button onClick={() => scrollToSection('why-website')} className="text-gray-700 hover:text-blue-600 transition-colors">Por que ter um site?</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-600 transition-colors">Sobre</button>
              <button onClick={() => scrollToSection('portfolio')} className="text-gray-700 hover:text-blue-600 transition-colors">Portfólio</button>
              <button onClick={() => scrollToSection('plans')} className="text-gray-700 hover:text-blue-600 transition-colors">Planos</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-600 transition-colors">Contato</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-16 min-h-screen flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10"></div>
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1609619385076-36a873425636)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-7xl font-bold text-gray-900">
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Zentech
                  </span>
                </h1>
                <p className="text-xl text-gray-600 font-medium">Innovation at light speed</p>
              </div>
              
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                  Sua empresa ainda não está 
                  <span className="text-red-600"> online?</span>
                </h2>
                <p className="text-2xl font-semibold text-red-600">
                  Está perdendo dinheiro!
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Desenvolvo sites e sistemas personalizados que transformam seu negócio, 
                  aumentam suas vendas e automatizam seus processos. 
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:scale-105 transform transition-all duration-200 shadow-lg"
                  onClick={() => scrollToSection('contact')}
                >
                  Solicite seu orçamento
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-2 hover:bg-gray-50"
                  onClick={() => scrollToSection('portfolio')}
                >
                  Ver Portfólio
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="w-full max-w-md mx-auto">
                <img 
                  src="https://customer-assets.emergentagent.com/job_zentech-dev/artifacts/peliw9vt_image.png" 
                  alt="Zentech Logo" 
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Website Section */}
      <section id="why-website" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Por que sua empresa precisa de um 
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"> site?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              No mundo digital de hoje, não ter presença online é sinônimo de perder oportunidades de negócio
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">Presença Online</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Seja encontrado pelos seus clientes 24/7. Mais de 4 bilhões de pessoas usam a internet diariamente.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">Credibilidade</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  85% dos consumidores pesquisam online antes de comprar. Um site profissional gera confiança.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-r from-pink-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">Automação</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Automatize atendimento, agendamentos e vendas. Trabalhe menos e ganhe mais.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl">Mais Vendas</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Empresas com site vendem 40% mais que as sem presença digital. Alcance clientes globalmente.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <img 
                src="https://images.unsplash.com/photo-1730382624709-81e52dd294d4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGdyb3d0aHxlbnwwfHx8fDE3NTQ2NjM4MDB8MA&ixlib=rb-4.1.0&q=85" 
                alt="Business Growth" 
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">Crescimento Constante</h3>
              <p className="text-gray-600">Construa seu negócio passo a passo com uma base sólida online</p>
            </div>
            <div className="text-center">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwzfHxidXNpbmVzcyUyMGdyb3d0aHxlbnwwfHx8fDE3NTQ2NjM4MDB8MA&ixlib=rb-4.1.0&q=85" 
                alt="Data Analytics" 
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">Resultados Mensuráveis</h3>
              <p className="text-gray-600">Acompanhe métricas e dados para tomar decisões estratégicas</p>
            </div>
            <div className="text-center">
              <img 
                src="https://images.unsplash.com/photo-1588702547919-26089e690ecc?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwyfHxvbmxpbmUlMjBwcmVzZW5jZXxlbnwwfHx8fDE3NTQ2NjM4MDZ8MA&ixlib=rb-4.1.0&q=85" 
                alt="Online Potential" 
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">Potencial Ilimitado</h3>
              <p className="text-gray-600">Online não há limites para o crescimento do seu negócio</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">
                Sobre a 
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"> Zentech</span>
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed">
                Sou uma desenvolvedora especializada em criar soluções digitais que realmente fazem a diferença 
                para pequenas e médias empresas. Com experiência em desenvolvimento web moderno, transformo 
                ideias em sistemas funcionais e lucrativos.
              </p>
              
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-gray-900">Minhas Competências:</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
                    <span className="text-gray-700 font-medium">Java com Spring Boot</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></div>
                    <span className="text-gray-700 font-medium">PHP</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-gradient-to-r from-pink-600 to-blue-600 rounded-full"></div>
                    <span className="text-gray-700 font-medium">HTML & CSS</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full"></div>
                    <span className="text-gray-700 font-medium">JavaScript</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-gradient-to-b from-blue-600 to-purple-600">
                <p className="text-lg text-gray-700 italic">
                  "Acredito que toda empresa, independente do tamanho, merece ter uma presença digital 
                  profissional e eficiente. Meu objetivo é democratizar o acesso à tecnologia."
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10 rounded-2xl p-8">
                <div className="text-center space-y-6">
                  <div className="w-24 h-24 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto">
                    <Code className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Desenvolvadora Full-Stack</h3>
                  <p className="text-gray-600">
                    Especialista em criar soluções web completas, desde a concepção até a implementação.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 pt-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        50+
                      </div>
                      <div className="text-sm text-gray-600">Projetos Concluídos</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        100%
                      </div>
                      <div className="text-sm text-gray-600">Clientes Satisfeitos</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meu 
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Portfólio</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Projetos que transformaram negócios e geraram resultados reais para meus clientes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="h-48 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 flex items-center justify-center">
                <Smartphone className="h-16 w-16 text-gray-700" />
              </div>
              <CardHeader>
                <CardTitle>Sistema de Agendamento</CardTitle>
                <CardDescription>Clínica Médica Digital</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Sistema completo de agendamento online com gestão de pacientes e integração WhatsApp.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">Java</span>
                  <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">Spring Boot</span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">MySQL</span>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  Ver Projeto
                </Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="h-48 bg-gradient-to-br from-purple-600/20 via-pink-600/20 to-blue-600/20 flex items-center justify-center">
                <Globe className="h-16 w-16 text-gray-700" />
              </div>
              <CardHeader>
                <CardTitle>E-commerce Responsivo</CardTitle>
                <CardDescription>Loja Virtual Moderna</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Loja online completa com carrinho, pagamento e gestão de produtos.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded">PHP</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">JavaScript</span>
                  <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">HTML/CSS</span>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  Ver Projeto
                </Button>
              </CardContent>
            </Card>

            <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="h-48 bg-gradient-to-br from-pink-600/20 via-blue-600/20 to-purple-600/20 flex items-center justify-center">
                <TrendingUp className="h-16 w-16 text-gray-700" />
              </div>
              <CardHeader>
                <CardTitle>Dashboard Gerencial</CardTitle>
                <CardDescription>Controle Empresarial</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Sistema de gestão com relatórios, gráficos e métricas em tempo real.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Java</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">Spring</span>
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">Chart.js</span>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  Ver Projeto
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Planos que se adaptam ao seu 
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">negócio</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Escolha entre aluguel mensal ou compra completa. Todas as opções incluem suporte técnico.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Basic Plan */}
            <Card className="relative hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-4">Plano Básico</CardTitle>
                <CardDescription className="text-lg">Site Institucional Profissional</CardDescription>
                <div className="mt-6">
                  <div className="text-3xl font-bold text-gray-900">R$ 299</div>
                  <div className="text-sm text-gray-600">/mês (aluguel)</div>
                  <div className="text-lg font-semibold text-blue-600 mt-2">ou R$ 2.999 (compra)</div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Design responsivo profissional</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Até 5 páginas</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Formulário de contato</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Integração WhatsApp</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>SEO básico</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Hospedagem incluída</span>
                </div>
                <Button className="w-full mt-6" onClick={() => scrollToSection('contact')}>
                  Escolher Plano
                </Button>
              </CardContent>
            </Card>

            {/* Intermediate Plan */}
            <Card className="relative hover:shadow-xl transition-all duration-300 border-2 border-purple-600">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Mais Popular
                </span>
              </div>
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-4">Plano Intermediário</CardTitle>
                <CardDescription className="text-lg">Site + Sistema de Gestão</CardDescription>
                <div className="mt-6">
                  <div className="text-3xl font-bold text-gray-900">R$ 499</div>
                  <div className="text-sm text-gray-600">/mês (aluguel)</div>
                  <div className="text-lg font-semibold text-purple-600 mt-2">ou R$ 4.999 (compra)</div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Tudo do Plano Básico</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Sistema de agendamento</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Catálogo de produtos</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Área do cliente</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Relatórios básicos</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Backup automático</span>
                </div>
                <Button className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-600" onClick={() => scrollToSection('contact')}>
                  Escolher Plano
                </Button>
              </CardContent>
            </Card>

            {/* Premium Plan */}
            <Card className="relative hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-4">Plano Premium</CardTitle>
                <CardDescription className="text-lg">Sistema Completo Personalizado</CardDescription>
                <div className="mt-6">
                  <div className="text-2xl font-bold text-gray-900">Sob Consulta</div>
                  <div className="text-sm text-gray-600">Projeto personalizado</div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Desenvolvimento 100% customizado</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Integração com APIs externas</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Sistema de pagamento</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>App mobile (opcional)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Suporte prioritário</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-600" />
                  <span>Manutenção incluída</span>
                </div>
                <Button className="w-full mt-6" onClick={() => scrollToSection('contact')}>
                  Solicitar Orçamento
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="mt-16 text-center">
            <div className="bg-white p-8 rounded-lg shadow-sm max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Automatize, modernize e ganhe mais tempo e dinheiro!
              </h3>
              <p className="text-lg text-gray-700 mb-6">
                Tenha um sistema feito sob medida para o seu negócio. Transforme processos manuais em automação inteligente.
              </p>
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"
                onClick={() => scrollToSection('contact')}
              >
                Comece agora sua transformação digital
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Entre em 
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Contato</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Pronto para transformar seu negócio? Vamos conversar sobre seu projeto!
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <Card className="p-6">
                <h3 className="text-2xl font-semibold mb-6">Informações de Contato</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                      <Phone className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">WhatsApp</p>
                      <p className="text-gray-600">(11) 99999-9999</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">E-mail</p>
                      <p className="text-gray-600">contato@zentech.dev</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-600 to-blue-600 rounded-full flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Localização</p>
                      <p className="text-gray-600">São Paulo, SP - Brasil</p>
                    </div>
                  </div>
                </div>
              </Card>

              <div className="bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-4">Por que escolher a Zentech?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <span>Atendimento personalizado e humanizado</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <span>Tecnologia de ponta e design moderno</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <span>Suporte técnico contínuo</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <span>Resultados comprovados</span>
                  </li>
                </ul>
              </div>
            </div>

            <Card className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-2xl font-semibold mb-6">Solicite seu orçamento gratuito</h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nome</label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">E-mail</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Assunto</label>
                  <Input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full"
                    placeholder="Qual tipo de projeto você precisa?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mensagem</label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full"
                    placeholder="Conte-me mais sobre seu projeto, necessidades e objetivos..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:scale-105 transform transition-all duration-200"
                  size="lg"
                >
                  {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
                  <Send className="ml-2 h-5 w-5" />
                </Button>

                {submitStatus === 'success' && (
                  <div className="p-4 bg-green-100 border border-green-400 text-green-700 rounded">
                    Mensagem enviada com sucesso! Entrarei em contato em breve.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
                    Erro ao enviar mensagem. Tente novamente ou entre em contato pelo WhatsApp.
                  </div>
                )}
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">Z</span>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Zentech
                </span>
              </div>
              <p className="text-gray-400 mb-4">Innovation at light speed</p>
              <p className="text-gray-400 max-w-md">
                Transformando negócios através da tecnologia. Desenvolvemos soluções digitais 
                que geram resultados reais para empresas de todos os tamanhos.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Serviços</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Sites Institucionais</li>
                <li>E-commerce</li>
                <li>Sistemas Web</li>
                <li>Apps Mobile</li>
                <li>Automação</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contato</h4>
              <ul className="space-y-2 text-gray-400">
                <li>contato@zentech.dev</li>
                <li>(11) 99999-9999</li>
                <li>São Paulo, SP</li>
                <li>Brasil</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Zentech. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;