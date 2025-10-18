/** @type {import('next').NextConfig} */
const nextConfig = {
  // Reduce chunk timeout to prevent hanging
  experimental: {
    // Improve development experience
    optimizeCss: true,
  },
  
  // Webpack configuration to prevent chunk loading issues
  webpack: (config, { dev, isServer }) => {
    if (dev && !isServer) {
      // Prevent chunk loading timeouts in development
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: 'all',
          cacheGroups: {
            default: {
              minChunks: 2,
              priority: -20,
              reuseExistingChunk: true
            }
          }
        }
      }
    }
    
    return config
  },
  
  // Improve development server stability
  onDemandEntries: {
    // Period (in ms) where the server will keep pages in the buffer
    maxInactiveAge: 25 * 1000,
    // Number of pages that should be kept simultaneously without being disposed
    pagesBufferLength: 5,
  },

  // Ensure proper module resolution
  transpilePackages: ['@tanstack/react-query']
}

module.exports = nextConfig