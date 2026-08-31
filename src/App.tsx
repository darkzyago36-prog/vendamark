import React, { useState } from 'react';
import Layout from './components/Layout';
import HomeView from './views/HomeView';
import CoursesView from './views/CoursesView';
import AboutView from './views/AboutView';
import ContactView from './views/ContactView';
import CourseDetailView from './views/CourseDetailView';
import { ViewState } from './data';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');

  const handleNavigate = (view: ViewState) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Layout currentView={currentView} onNavigate={handleNavigate}>
      {currentView === 'home' && <HomeView onNavigate={handleNavigate} />}
      {currentView === 'courses' && <CoursesView onNavigate={handleNavigate} />}
      {currentView === 'about' && <AboutView />}
      {currentView === 'contact' && <ContactView />}
      {currentView === 'course-detail' && <CourseDetailView />}
    </Layout>
  );
}

