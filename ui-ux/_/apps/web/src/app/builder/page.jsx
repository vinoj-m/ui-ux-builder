"use client";

import { useState, useEffect } from "react";
import { Menu, Search, Linkedin, Twitter, ChevronUp, Palette, Layout, Code, Eye, Monitor, Smartphone, Settings, Plus, Save, Download, Move, Type, Square, Image as ImageIcon } from "lucide-react";

export default function BuilderPage() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeView, setActiveView] = useState('desktop');
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [canvasElements, setCanvasElements] = useState([
    {
      id: 1,
      type: 'header',
      content: 'Welcome to Your Project',
      x: 50,
      y: 50,
      width: 400,
      height: 60
    },
    {
      id: 2,
      type: 'text',
      content: 'This is a sample text block that you can customize.',
      x: 50,
      y: 130,
      width: 350,
      height: 80
    },
    {
      id: 3,
      type: 'button',
      content: 'Get Started',
      x: 50,
      y: 230,
      width: 120,
      height: 40
    }
  ]);

  const components = [
    { id: 'header', name: 'Header', icon: <Type size={20} />, category: 'Text' },
    { id: 'text', name: 'Text Block', icon: <Type size={20} />, category: 'Text' },
    { id: 'button', name: 'Button', icon: <Square size={20} />, category: 'Interactive' },
    { id: 'image', name: 'Image', icon: <ImageIcon size={20} />, category: 'Media' },
    { id: 'container', name: 'Container', icon: <Layout size={20} />, category: 'Layout' },
    { id: 'card', name: 'Card', icon: <Square size={20} />, category: 'Layout' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleComponentSelect = (element) => {
    setSelectedComponent(element);
  };

  const renderCanvasElement = (element) => {
    const isSelected = selectedComponent?.id === element.id;
    
    switch (element.type) {
      case 'header':
        return (
          <div
            key={element.id}
            className={`absolute cursor-pointer border-2 transition-all ${
              isSelected ? 'border-blue-500 bg-blue-50' : 'border-transparent hover:border-gray-300'
            }`}
            style={{
              left: element.x,
              top: element.y,
              width: element.width,
              height: element.height
            }}
            onClick={() => handleComponentSelect(element)}
          >
            <h1 className="text-2xl font-bold text-gray-900 font-[Playfair_Display]">
              {element.content}
            </h1>
          </div>
        );
      case 'text':
        return (
          <div
            key={element.id}
            className={`absolute cursor-pointer border-2 transition-all ${
              isSelected ? 'border-blue-500 bg-blue-50' : 'border-transparent hover:border-gray-300'
            }`}
            style={{
              left: element.x,
              top: element.y,
              width: element.width,
              height: element.height
            }}
            onClick={() => handleComponentSelect(element)}
          >
            <p className="text-sm text-gray-600 leading-relaxed">
              {element.content}
            </p>
          </div>
        );
      case 'button':
        return (
          <div
            key={element.id}
            className={`absolute cursor-pointer border-2 transition-all ${
              isSelected ? 'border-blue-500 bg-blue-50' : 'border-transparent hover:border-gray-300'
            }`}
            style={{
              left: element.x,
              top: element.y,
              width: element.width,
              height: element.height
            }}
            onClick={() => handleComponentSelect(element)}
          >
            <button className="w-full h-full bg-black text-white text-sm font-semibold hover:bg-gray-800 transition-colors">
              {element.content}
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-[InstrumentSans]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-6">
            <a href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-black rounded-sm"></div>
              <span className="font-bold text-xl">Builder</span>
            </a>
            
            {/* View Controls */}
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setActiveView('desktop')}
                className={`p-2 rounded transition-colors ${
                  activeView === 'desktop'
                    ? 'bg-black text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Monitor size={16} />
              </button>
              <button
                onClick={() => setActiveView('tablet')}
                className={`p-2 rounded transition-colors ${
                  activeView === 'tablet'
                    ? 'bg-black text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Square size={16} />
              </button>
              <button
                onClick={() => setActiveView('mobile')}
                className={`p-2 rounded transition-colors ${
                  activeView === 'mobile'
                    ? 'bg-black text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Smartphone size={16} />
              </button>
            </div>
          </div>

          {/* Top Navigation */}
          <nav className="flex items-center space-x-4 sm:space-x-6 md:space-x-10 text-[10px] sm:text-xs tracking-wide uppercase">
            <button className="flex items-center space-x-1 sm:space-x-2 text-gray-700 hover:text-black opacity-70 hover:opacity-100 transition-all duration-200">
              <Search className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Search</span>
            </button>
            <a href="/" className="text-gray-700 hover:text-black opacity-70 hover:opacity-100 transition-all duration-200">
              Home
            </a>
            <a href="/career" className="text-gray-700 hover:text-black opacity-70 hover:opacity-100 transition-all duration-200">
              Career
            </a>
            <a href="/trends" className="text-gray-700 hover:text-black opacity-70 hover:opacity-100 transition-all duration-200">
              Trends
            </a>
            <a href="/about" className="text-gray-700 hover:text-black opacity-70 hover:opacity-100 transition-all duration-200">
              About
            </a>
            <button className="font-bold text-black border-b-2 border-black">
              Builder
            </button>
          </nav>
        </div>
      </header>

      {/* Main Builder Interface */}
      <div className="flex flex-1">
        {/* Component Library Sidebar */}
        <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-6">
            <p className="text-[9px] sm:text-[10px] md:text-xs tracking-[.2em] text-gray-500 uppercase font-semibold mb-2">
              Components
            </p>
            <h2 className="font-[Playfair_Display] text-2xl font-bold text-[#232323] mb-6">
              Design Library
            </h2>
            
            <div className="space-y-4">
              {['Text', 'Interactive', 'Layout', 'Media'].map(category => (
                <div key={category} className="border-b border-gray-100 pb-4">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">{category}</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {components
                      .filter(comp => comp.category === category)
                      .map(component => (
                        <button
                          key={component.id}
                          className="flex flex-col items-center p-3 border border-gray-200 rounded hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 cursor-grab active:cursor-grabbing"
                          draggable
                        >
                          <div className="text-gray-600 mb-2">
                            {component.icon}
                          </div>
                          <span className="text-xs text-gray-700 font-medium">
                            {component.name}
                          </span>
                        </button>
                      ))
                    }
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 flex flex-col">
          {/* Canvas Header */}
          <div className="bg-gray-50 border-b border-gray-200 px-6 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <h3 className="text-sm font-semibold text-gray-900">Canvas</h3>
                <span className="text-xs text-gray-500">
                  {activeView} view • {canvasElements.length} elements
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <button className="flex items-center space-x-1 text-xs text-gray-600 hover:text-gray-900 px-3 py-1 border border-gray-300 rounded hover:border-gray-400 transition-all">
                  <Eye size={14} />
                  <span>Preview</span>
                </button>
                <button className="flex items-center space-x-1 text-xs text-white bg-black px-3 py-1 rounded hover:bg-gray-800 transition-all">
                  <Save size={14} />
                  <span>Save</span>
                </button>
              </div>
            </div>
          </div>

          {/* Canvas */}
          <div className="flex-1 bg-gray-100 p-8 overflow-auto">
            <div className="flex justify-center">
              <div 
                className={`bg-white shadow-lg transition-all ${
                  activeView === 'mobile' ? 'w-[375px] h-[667px]' :
                  activeView === 'tablet' ? 'w-[768px] h-[1024px]' :
                  'w-full max-w-6xl min-h-[800px]'
                } relative`}
              >
                {/* Canvas Grid */}
                <div 
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `
                      linear-gradient(to right, #e5e7eb 1px, transparent 1px),
                      linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
                    `,
                    backgroundSize: '20px 20px'
                  }}
                />
                
                {/* Canvas Elements */}
                {canvasElements.map(renderCanvasElement)}
                
                {/* Drop Zone Indicator */}
                <div className="absolute inset-4 border-2 border-dashed border-gray-300 rounded flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
                  <div className="text-center text-gray-500">
                    <Plus size={32} className="mx-auto mb-2" />
                    <p className="text-sm">Drag components here</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Properties Panel */}
        {selectedComponent && (
          <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
            <div className="p-6">
              <p className="text-[9px] sm:text-[10px] md:text-xs tracking-[.2em] text-gray-500 uppercase font-semibold mb-2">
                Properties
              </p>
              <h2 className="font-[Playfair_Display] text-2xl font-bold text-[#232323] mb-6">
                Element Settings
              </h2>

              <div className="space-y-6">
                {/* Element Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Type</label>
                  <div className="bg-gray-50 px-3 py-2 rounded text-sm text-gray-700 capitalize">
                    {selectedComponent.type}
                  </div>
                </div>

                {/* Content */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Content</label>
                  <textarea
                    value={selectedComponent.content}
                    onChange={(e) => {
                      setCanvasElements(elements =>
                        elements.map(el =>
                          el.id === selectedComponent.id
                            ? { ...el, content: e.target.value }
                            : el
                        )
                      );
                      setSelectedComponent({ ...selectedComponent, content: e.target.value });
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-1"
                    rows="3"
                  />
                </div>

                {/* Position */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Position</label>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">X</label>
                      <input
                        type="number"
                        value={selectedComponent.x}
                        onChange={(e) => {
                          const newX = parseInt(e.target.value) || 0;
                          setCanvasElements(elements =>
                            elements.map(el =>
                              el.id === selectedComponent.id
                                ? { ...el, x: newX }
                                : el
                            )
                          );
                          setSelectedComponent({ ...selectedComponent, x: newX });
                        }}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-1"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Y</label>
                      <input
                        type="number"
                        value={selectedComponent.y}
                        onChange={(e) => {
                          const newY = parseInt(e.target.value) || 0;
                          setCanvasElements(elements =>
                            elements.map(el =>
                              el.id === selectedComponent.id
                                ? { ...el, y: newY }
                                : el
                            )
                          );
                          setSelectedComponent({ ...selectedComponent, y: newY });
                        }}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-1"
                      />
                    </div>
                  </div>
                </div>

                {/* Size */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Size</label>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Width</label>
                      <input
                        type="number"
                        value={selectedComponent.width}
                        onChange={(e) => {
                          const newWidth = parseInt(e.target.value) || 0;
                          setCanvasElements(elements =>
                            elements.map(el =>
                              el.id === selectedComponent.id
                                ? { ...el, width: newWidth }
                                : el
                            )
                          );
                          setSelectedComponent({ ...selectedComponent, width: newWidth });
                        }}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-1"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Height</label>
                      <input
                        type="number"
                        value={selectedComponent.height}
                        onChange={(e) => {
                          const newHeight = parseInt(e.target.value) || 0;
                          setCanvasElements(elements =>
                            elements.map(el =>
                              el.id === selectedComponent.id
                                ? { ...el, height: newHeight }
                                : el
                            )
                          );
                          setSelectedComponent({ ...selectedComponent, height: newHeight });
                        }}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-1"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <hr className="w-16 sm:w-20 border-t border-gray-300 my-8" />

              {/* Actions */}
              <div className="space-y-3">
                <button className="w-full bg-black text-white py-2 px-4 rounded text-sm font-semibold hover:bg-gray-800 transition-colors">
                  Duplicate Element
                </button>
                <button className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded text-sm font-semibold hover:border-gray-400 hover:bg-gray-50 transition-colors">
                  Reset Position
                </button>
                <button className="w-full border border-red-300 text-red-600 py-2 px-4 rounded text-sm font-semibold hover:bg-red-50 transition-colors">
                  Delete Element
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Scroll-to-top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="hidden md:flex fixed bottom-6 right-6 w-10 h-10 border border-gray-300 rounded-sm items-center justify-center hover:bg-gray-50 hover:border-gray-400 active:bg-gray-100 transition-all duration-200 bg-white"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-4 h-4 text-gray-700" />
        </button>
      )}

      {/* Google Fonts */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400&display=swap');
        
        .font-\[InstrumentSans\] {
          font-family: 'Instrument Sans', sans-serif;
        }
        
        .font-\[Playfair_Display\] {
          font-family: 'Playfair Display', serif;
        }
      `}</style>
    </div>
  );
}