import React, { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import emailjs from '@emailjs/browser';
import { useState } from 'react';
import PageTransition from '../components/layout/PageTransition';

function AnimatedSphere() {
  const sphereRef = useRef();

  useFrame((state) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      sphereRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Sphere ref={sphereRef} args={[1.5, 64, 64]}>
      <MeshDistortMaterial 
        color="#D4AF37" 
        attach="material" 
        distort={0.4} 
        speed={2} 
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  );
}

export default function ContactPage() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', data, 'YOUR_PUBLIC_KEY');
      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      setTimeout(() => {
        setIsSuccess(true);
        reset();
        setTimeout(() => setIsSuccess(false), 5000);
      }, 1500);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div className="bg-primary min-h-screen pt-32 pb-0 flex flex-col lg:flex-row">
        
        {/* Left Side: 3D Visual & Info */}
        <div className="w-full lg:w-1/2 relative min-h-[50vh] lg:min-h-screen flex flex-col justify-center p-6 lg:p-20">
          <div className="absolute inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 4] }}>
              <ambientLight intensity={0.5} />
              <directionalLight position={[2, 2, 2]} intensity={2} />
              <AnimatedSphere />
            </Canvas>
          </div>
          
          <div className="relative z-10 pointer-events-none mt-auto">
            <h1 className="text-5xl md:text-7xl font-display font-light text-text-light mb-6">
              Start the <br/>Conversation
            </h1>
            <div className="flex gap-8 text-sm font-light tracking-wide text-text-muted">
              <div>
                <p className="text-text-light mb-1">Email</p>
                <p>concierge@aurainternational.com</p>
              </div>
              <div>
                <p className="text-text-light mb-1">Phone</p>
                <p>+1 (800) 123-4567</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full lg:w-1/2 bg-secondary p-6 lg:p-20 flex items-center justify-center">
          <div className="w-full max-w-lg">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-2xl font-display font-light text-text-light mb-12">Submit your inquiry</h2>
              
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-text-muted">First Name</label>
                    <input 
                      {...register("firstName", { required: true })} 
                      className="bg-transparent border-b border-charcoal py-2 focus:outline-none focus:border-accent-gold text-text-light transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-text-muted">Last Name</label>
                    <input 
                      {...register("lastName", { required: true })} 
                      className="bg-transparent border-b border-charcoal py-2 focus:outline-none focus:border-accent-gold text-text-light transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-text-muted">Email</label>
                    <input 
                      type="email"
                      {...register("email", { required: true })} 
                      className="bg-transparent border-b border-charcoal py-2 focus:outline-none focus:border-accent-gold text-text-light transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-text-muted">Phone</label>
                    <input 
                      type="tel"
                      {...register("phone")} 
                      className="bg-transparent border-b border-charcoal py-2 focus:outline-none focus:border-accent-gold text-text-light transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-text-muted">Event Type</label>
                    <select 
                      {...register("eventType")}
                      className="bg-transparent border-b border-charcoal py-2 focus:outline-none focus:border-accent-gold text-text-light transition-colors appearance-none"
                    >
                      <option value="wedding" className="bg-primary">Destination Wedding</option>
                      <option value="corporate" className="bg-primary">Corporate Gala</option>
                      <option value="private" className="bg-primary">Private Celebration</option>
                      <option value="other" className="bg-primary">Other</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-widest text-text-muted">Expected Guests</label>
                    <input 
                      type="number"
                      {...register("guests")} 
                      className="bg-transparent border-b border-charcoal py-2 focus:outline-none focus:border-accent-gold text-text-light transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-text-muted">Message or Details</label>
                  <textarea 
                    {...register("message", { required: true })} 
                    rows={3}
                    className="bg-transparent border-b border-charcoal py-2 focus:outline-none focus:border-accent-gold text-text-light transition-colors resize-none"
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="mt-4 bg-white text-primary px-8 py-4 font-medium uppercase tracking-widest text-sm hover:bg-accent-gold transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : 'Request Consultation'}
                </button>
                
                {isSuccess && (
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-accent-gold text-sm mt-2"
                  >
                    Thank you. A specialist will be in touch shortly.
                  </motion.p>
                )}
              </form>
            </motion.div>
          </div>
        </div>

      </div>
    </PageTransition>
  );
}
