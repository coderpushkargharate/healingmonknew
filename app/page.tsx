'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Activity, Award, Brain, Calendar, CircleCheck as CheckCircle, Heart, MessageSquare, Phone, Star, Users } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    category: '',
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b-4 border-teal-500 sticky top-0 z-50 shadow-md">
        <nav className="container mx-auto px-6 ">
          <div className="flex items-center justify-between">
     <div className="flex items-center py-0">
  <img
    src="https://www.thehealingmonk.in/logo2.svg"
    alt="Healing Monk Logo"
    className="w-full max-w-[180px] h-auto"
  />
</div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-gray-700 hover:text-teal-600 transition font-medium">Services</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-teal-600 transition font-medium">How It Works</a>
              <a href="#doctors" className="text-gray-700 hover:text-teal-600 transition font-medium">Our Team</a>
              <a href="#stories" className="text-gray-700 hover:text-teal-600 transition font-medium">Success Stories</a>
              <Link href="/signin">
                <Button className="bg-teal-600 hover:bg-teal-700 text-white">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </nav>
      </header>

      <section className="relative bg-cover bg-center py-24" style={{backgroundImage: 'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(https://www.thehealingmonk.in/HomePage/hero1.jpg)', backgroundAttachment: 'fixed'}}>
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-4 leading-tight text-white">
                Healing that Aligns<br />
                <span className="text-orange-400">Body, Mind & Lifestyle</span>
              </h1>
              <p className="text-xl mb-2 text-gray-100 font-medium">
                Precision Care for Pain-Free Mobility
              </p>
              <p className="text-lg mb-8 text-gray-200">
                Expert-guided care that focuses on understanding your body, reducing pain, and improving movement.
              </p>
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-6 text-lg rounded-full">
                Book Your Free Session →
              </Button>
            </div>
            <div className="relative">
              <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
                <CardHeader>
                  <div className="flex items-center space-x-2 mb-4">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <span className="text-lg font-semibold">4.9</span>
                    <span className="text-sm">950+ Google Reviews</span>
                  </div>
                </CardHeader>
              </Card>
              <div className="mt-8 bg-green-500 rounded-full px-6 py-3 inline-flex items-center space-x-2 cursor-pointer hover:bg-green-600 transition">
                <Phone className="w-5 h-5" />
                <span className="font-semibold">Chat on WhatsApp</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">20000+</div>
              <div className="text-pink-200">Patients Recovered</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">10000+</div>
              <div className="text-pink-200">Surgeries Prevented</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">95%</div>
              <div className="text-pink-200">Success Rate</div>
            </div>
          </div>
          <div className="text-center mt-6 text-lg font-semibold">
            Proven results, from chronic pain to complete recovery.
          </div>
        </div>
      </section>

      <section id="booking" className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Book Your Session</h2>
          <Card className="max-w-2xl mx-auto shadow-xl">
            <CardContent className="p-8">
              <div className="space-y-6">
                <Input
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="h-12"
                />
                <div className="flex space-x-4">
                  <Input placeholder="+91" className="w-24 h-12" disabled />
                  <Input
                    placeholder="WhatsApp Preferred"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="flex-1 h-12"
                  />
                </div>
                <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="back-pain">Back Pain</SelectItem>
                    <SelectItem value="neck-pain">Neck Pain</SelectItem>
                    <SelectItem value="shoulder-pain">Shoulder Pain</SelectItem>
                    <SelectItem value="knee-pain">Knee Pain</SelectItem>
                    <SelectItem value="sports-injury">Sports Injury</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex items-start space-x-2">
                  <input type="checkbox" className="mt-1" />
                  <p className="text-sm text-gray-600">
                    I have read and agree to HealingMonk's Terms of Use and Privacy Policy.
                  </p>
                </div>
                <Link href="/dashboard/user/book-appointment">
                  <Button className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-lg font-semibold">
                    Book Your Session
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="doctors" className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            Our Team of Experienced Physiotherapists
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Dr. Radhika Kaple',
                title: 'Physiotherapist',
                qualification: 'MPTh (Ortho)',
                experience: '12+ years of experience',
                specialties: ['Back Pain', 'Neck Pain', 'Knee Pain/Surgery'],
              },
              {
                name: 'Dr. Krishnapriya',
                title: 'Physiotherapist',
                qualification: 'MS in Health and Rehabilitation Sciences',
                experience: '10+ years of experience',
                specialties: ['Sports Injury', 'Back Pain', 'Neck Pain'],
              },
              {
                name: 'Dr. Tejal Ranjandekar',
                title: 'Physiotherapist',
                qualification: 'MPTh',
                experience: '8+ years of experience',
                specialties: ['Shoulder Pain', 'Back Pain', 'Knee Pain'],
              },
            ].map((doctor, idx) => (
              <Card key={idx} className="hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-full h-64 bg-gradient-to-br from-teal-100 to-teal-200 rounded-lg mb-4 flex items-center justify-center">
                    <Users className="w-32 h-32 text-teal-500" />
                  </div>
                  <CardTitle className="text-xl text-gray-900">{doctor.name}</CardTitle>
                  <CardDescription className="text-teal-600">{doctor.title}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="font-semibold text-gray-700 mb-2">{doctor.qualification}</p>
                  <p className="text-sm text-gray-600 mb-4">{doctor.experience}</p>
                  <div className="flex flex-wrap gap-2">
                    {doctor.specialties.map((specialty, i) => (
                      <span key={i} className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-xs">
                        {specialty}
                      </span>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    Know More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="ai-chat" className="py-16 bg-teal-50">
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center space-x-2 bg-teal-100 px-4 py-2 rounded-full mb-6">
            <Brain className="w-5 h-5 text-teal-600" />
            <span className="text-teal-900 font-semibold">DR.FLEX AI</span>
          </div>
          <h2 className="text-4xl font-bold mb-6 text-gray-900">
            Get direct answers on your Chronic Pain
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            HealingMonk's AI-powered assistant designed to provide medical information and support instantly.
          </p>
          <Link href="/ai-chat">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600 px-8 py-6 text-lg">
              <MessageSquare className="w-5 h-5 mr-2" />
              Ask a question
            </Button>
          </Link>
        </div>
      </section>

      <section id="pain-areas" className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-900">
                From Aches to Chronic Pain<br />
                <span className="text-purple-600">We've Got You Covered</span>
              </h2>
              <div className="space-y-4">
                {['Neck', 'Lower Back', 'Wrist', 'Hand', 'Knee', 'Ankle'].map((area, idx) => (
                  <div key={idx} className="flex items-center space-x-3 p-3 hover:bg-purple-50 rounded-lg transition cursor-pointer">
                    <Activity className="w-6 h-6 text-purple-600" />
                    <span className="text-lg font-semibold text-purple-900">{area}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-pink-200 to-purple-200 rounded-3xl flex items-center justify-center">
                <Activity className="w-48 h-48 text-purple-400" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-16 bg-gradient-to-b from-purple-50 to-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-purple-900">
            How Online Physiotherapy Works
          </h2>
          <div className="space-y-24">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1">
                <div className="text-6xl font-bold text-purple-200 mb-4">1</div>
                <h3 className="text-2xl font-bold mb-4 text-purple-900">AI powered scanning</h3>
                <p className="text-gray-700">
                  Let science first understand the strength, weaknesses, and alignment issues in the body
                </p>
              </div>
              <div className="flex-1">
                <div className="w-full h-64 bg-gradient-to-br from-purple-200 to-pink-200 rounded-lg flex items-center justify-center">
                  <Brain className="w-32 h-32 text-purple-400" />
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row-reverse items-center gap-12">
              <div className="flex-1">
                <div className="text-6xl font-bold text-purple-200 mb-4">2</div>
                <h3 className="text-2xl font-bold mb-4 text-purple-900">1-on-1 sessions with an Physiotherapist</h3>
                <p className="text-gray-700">
                  Scanning results from the technology are analyzed deeply by the Physiotherapist
                </p>
              </div>
              <div className="flex-1">
                <div className="w-full h-64 bg-gradient-to-br from-purple-200 to-pink-200 rounded-lg flex items-center justify-center">
                  <Users className="w-32 h-32 text-purple-400" />
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1">
                <div className="text-6xl font-bold text-purple-200 mb-4">3</div>
                <h3 className="text-2xl font-bold mb-4 text-purple-900">A detailed assessment report</h3>
                <p className="text-gray-700">
                  Data from technology and Physiotherapist are combined to build a customized plan
                </p>
              </div>
              <div className="flex-1">
                <div className="w-full h-64 bg-gradient-to-br from-purple-200 to-pink-200 rounded-lg flex items-center justify-center">
                  <Activity className="w-32 h-32 text-purple-400" />
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row-reverse items-center gap-12">
              <div className="flex-1">
                <div className="text-6xl font-bold text-purple-200 mb-4">4</div>
                <h3 className="text-2xl font-bold mb-4 text-purple-900">Starting the program</h3>
                <p className="text-gray-700">
                  Start sessions in expert care and constant monitoring of progress
                </p>
              </div>
              <div className="flex-1">
                <div className="w-full h-64 bg-gradient-to-br from-purple-200 to-pink-200 rounded-lg flex items-center justify-center">
                  <Calendar className="w-32 h-32 text-purple-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="stories" className="py-16 bg-gradient-to-b from-pink-50 to-purple-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="text-purple-600">Success Stories</span> From Our Users
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: 'Raj Govindan',
                rating: 5,
                text: 'I have been using HealingMonk for over two months to help manage my chronic back pain, and the results have been very encouraging.',
              },
              {
                name: 'Kalpita Anwekar',
                rating: 5,
                text: 'I struggled with lower back pain for months before joining HealingMonk. Dr. Anuja patiently understood my problem.',
              },
              {
                name: 'Aryaman Gupta',
                rating: 5,
                text: 'My experience with HealingMonk has been excellent. Dr. Khushbu has been incredibly dedicated.',
              },
              {
                name: 'Mandeep Kour',
                rating: 5,
                text: 'I was in severe pain when I met Dr. Saba. With her compassionate approach, I recovered completely.',
              },
            ].map((story, idx) => (
              <Card key={idx} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(story.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-700 mb-4">{story.text}</p>
                  <p className="font-semibold text-purple-900">{story.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="w-8 h-8" />
                <span className="text-2xl font-bold">HealingMonk</span>
              </div>
              <p className="text-gray-400">
                Expert online physiotherapy for a pain-free life
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#services" className="hover:text-white">Services</a></li>
                <li><a href="#doctors" className="hover:text-white">Our Team</a></li>
                <li><a href="#how-it-works" className="hover:text-white">How It Works</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>healingmonk.notify@gmail.com</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Download App</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full">App Store</Button>
                <Button variant="outline" className="w-full">Google Play</Button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 HealingMonk. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
