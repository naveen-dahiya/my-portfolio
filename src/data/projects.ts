export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
 
  
  
 
  {
    id: '6',
    title: 'Portfolio Website',
    description: 'A responsive portfolio website built with modern web technologies, featuring dark mode, smooth animations, and optimized performance.',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600',
    technologies: ['Html', 'Css', 'JavaScript'],
    category: 'Frontend',
    demoUrl: 'https://naveenchoudhary.github.io',
    githubUrl: 'https://github.com/naveenchoudhary',
    featured: false,
  },
];

export const categories = ['All', 'Frontend', 'Backend', 'Full Stack'];