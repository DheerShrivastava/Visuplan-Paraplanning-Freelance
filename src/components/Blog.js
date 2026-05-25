import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, TrendingUp, Shield, Target } from 'lucide-react';

const Blog = ({ region }) => {
  const isAustralia = region === 'australia';

  const blogPosts = {
    australia: [
      {
        id: 1,
        title: "Understanding Australian Financial Services Regulations",
        excerpt: "A comprehensive guide to staying compliant with ASIC regulations and best practices for financial advisers.",
        author: "Sarah Mitchell",
        date: "2024-01-15",
        category: "Compliance",
        readTime: "5 min read",
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: true
      },
      {
        id: 2,
        title: "Best Practices for SOA Preparation in 2024",
        excerpt: "Learn the latest techniques and requirements for creating comprehensive Statements of Advice.",
        author: "Michael Chen",
        date: "2024-01-10",
        category: "SOA",
        readTime: "7 min read",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 3,
        title: "Streamlining Your Paraplanning Workflow",
        excerpt: "Tips and strategies to improve efficiency and reduce turnaround times in your paraplanning process.",
        author: "Emma Thompson",
        date: "2024-01-05",
        category: "Process",
        readTime: "6 min read",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
      }
    ],
    india: [
      {
        id: 1,
        title: "Building Global Partnerships in Financial Services",
        excerpt: "How Indian paraplanning teams are supporting international financial advisers with world-class services.",
        author: "Priya Sharma",
        date: "2024-01-15",
        category: "Partnership",
        readTime: "5 min read",
        image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: true
      },
      {
        id: 2,
        title: "Career Opportunities in Paraplanning",
        excerpt: "Explore exciting career paths in the financial services industry and how to get started in paraplanning.",
        author: "Raj Patel",
        date: "2024-01-10",
        category: "Career",
        readTime: "7 min read",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 3,
        title: "Outsourcing Success Stories",
        excerpt: "Real case studies of successful partnerships between international advisers and Indian paraplanning teams.",
        author: "Anita Singh",
        date: "2024-01-05",
        category: "Success Stories",
        readTime: "6 min read",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
      }
    ]
  };

  const currentPosts = blogPosts[region] || blogPosts.australia;

  const categories = {
    australia: [
      { name: "Compliance", icon: Shield, color: "from-blue-500 to-blue-600" },
      { name: "SOA", icon: Target, color: "from-green-500 to-green-600" },
      { name: "Process", icon: TrendingUp, color: "from-purple-500 to-purple-600" }
    ],
    india: [
      { name: "Partnership", icon: Target, color: "from-blue-500 to-blue-600" },
      { name: "Career", icon: TrendingUp, color: "from-green-500 to-green-600" },
      { name: "Success Stories", icon: Shield, color: "from-purple-500 to-purple-600" }
    ]
  };

  const currentCategories = categories[region] || categories.australia;

  return (
    <section id="blog" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-navy-900 mb-6">
            Latest Insights
          </h2>
          <p className="text-xl text-navy-600 max-w-3xl mx-auto leading-relaxed">
            {isAustralia 
              ? "Stay updated with the latest trends and best practices in Australian paraplanning"
              : "Discover insights about global paraplanning partnerships and career opportunities"
            }
          </p>
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {currentCategories.map((category, index) => (
            <motion.button
              key={category.name}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full bg-gradient-to-r ${category.color} text-white font-medium transition-all duration-300 hover:shadow-lg`}
            >
              <category.icon className="w-4 h-4" />
              <span>{category.name}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          {currentPosts.filter(post => post.featured).map((post) => (
            <div key={post.id} className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl overflow-hidden">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="p-8 md:p-12 text-white">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                    <span className="text-primary-200 text-sm">{post.readTime}</span>
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-poppins font-bold mb-4">
                    {post.title}
                  </h3>
                  
                  <p className="text-primary-200 mb-6 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-medium">{post.author}</div>
                        <div className="text-primary-200 text-sm">{post.date}</div>
                      </div>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-white text-primary-600 font-medium px-6 py-3 rounded-lg hover:bg-primary-50 transition-colors duration-300 flex items-center space-x-2"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
                
                <div className="relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Other Posts */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentPosts.filter(post => !post.featured).map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="card overflow-hidden cursor-pointer"
            >
              <div className="relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center space-x-4 text-sm text-navy-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <User className="w-4 h-4" />
                    <span>{post.author}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-poppins font-semibold text-navy-900 mb-3 line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-navy-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-navy-500">{post.readTime}</span>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-primary-600 font-medium hover:text-primary-700 transition-colors duration-300 flex items-center space-x-1"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-poppins font-bold text-navy-900 mb-4">
              Stay Updated
            </h3>
            <p className="text-navy-600 mb-6 max-w-2xl mx-auto">
              Subscribe to our newsletter for the latest insights and updates in paraplanning.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary whitespace-nowrap"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;

