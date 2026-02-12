import { Button } from './ui/button';
import { Card } from './ui/card';
import { Footer } from './Footer';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { ShoppingCart, SlidersHorizontal, Heart, Eye, Star, TrendingUp } from './icons';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const products = [
  {
    id: 1,
    name: 'Calculus Textbook',
    price: 45,
    category: 'Books',
    condition: 'Used',
    seller: 'John D.',
    rating: 4.5,
    views: 234,
    image: 'https://images.unsplash.com/photo-1646032539375-2ecd919356ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0Ym9vayUyMGJvb2tzJTIwZGVza3xlbnwxfHx8fDE3NjExNjA5MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 2,
    name: 'MacBook Pro 2021',
    price: 1200,
    category: 'Gadgets',
    condition: 'Like New',
    seller: 'Sarah M.',
    rating: 5.0,
    views: 892,
    featured: true,
    image: 'https://images.unsplash.com/photo-1729496293008-0794382070c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMGVsZWN0cm9uaWNzfGVufDF8fHx8MTc2MTExMjM3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 3,
    name: 'Winter Jacket',
    price: 60,
    category: 'Clothes',
    condition: 'Good',
    seller: 'Mike T.',
    rating: 4.0,
    views: 156,
    image: 'https://images.unsplash.com/photo-1564859228273-274232fdb516?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMGZhc2hpb24lMjBhcHBhcmVsfGVufDF8fHx8MTc2MTA2MTE1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 4,
    name: 'Wireless Headphones',
    price: 85,
    category: 'Gadgets',
    condition: 'Like New',
    seller: 'Emma W.',
    rating: 4.8,
    views: 421,
    image: 'https://images.unsplash.com/photo-1565495055951-25a25e021cef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFkcGhvbmVzJTIwZ2FkZ2V0JTIwdGVjaHxlbnwxfHx8fDE3NjExNjA5Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 5,
    name: 'Backpack',
    price: 35,
    category: 'Accessories',
    condition: 'Good',
    seller: 'Alex K.',
    rating: 4.2,
    views: 198,
    image: 'https://images.unsplash.com/photo-1528921581519-52b9d779df2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWNrcGFjayUyMHN0dWRlbnQlMjBhY2Nlc3Nvcmllc3xlbnwxfHx8fDE3NjExNjA5Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 6,
    name: 'Scientific Calculator',
    price: 25,
    category: 'Supplies',
    condition: 'Like New',
    seller: 'Lisa P.',
    rating: 4.6,
    views: 312,
    image: 'https://images.unsplash.com/photo-1684146771259-99b8b6089568?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxjdWxhdG9yJTIwc3R1ZHklMjBzdXBwbGllc3xlbnwxfHx8fDE3NjExNjA5Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 7,
    name: 'Biology Textbook',
    price: 55,
    category: 'Books',
    condition: 'Used',
    seller: 'David R.',
    rating: 4.3,
    views: 187,
    image: 'https://images.unsplash.com/photo-1646032539375-2ecd919356ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0Ym9vayUyMGJvb2tzJTIwZGVza3xlbnwxfHx8fDE3NjExNjA5MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 8,
    name: 'Denim Jacket',
    price: 40,
    category: 'Clothes',
    condition: 'Good',
    seller: 'Nina S.',
    rating: 4.4,
    views: 203,
    image: 'https://images.unsplash.com/photo-1564859228273-274232fdb516?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMGZhc2hpb24lMjBhcHBhcmVsfGVufDF8fHx8MTc2MTA2MTE1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 9,
    name: 'iPad Air',
    price: 450,
    category: 'Gadgets',
    condition: 'Like New',
    seller: 'Chris L.',
    rating: 4.9,
    views: 678,
    featured: true,
    image: 'https://images.unsplash.com/photo-1729496293008-0794382070c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMGVsZWN0cm9uaWNzfGVufDF8fHx8MTc2MTExMjM3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
];

export function Catalogue() {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [likedItems, setLikedItems] = useState<number[]>([]);
  
  const categories = ['All', 'Books', 'Gadgets', 'Clothes', 'Accessories', 'Supplies'];
  const conditions = ['New', 'Like New', 'Good', 'Used'];
  const priceRanges = ['Under $50', '$50-$100', '$100-$500', 'Over $500'];

  const toggleLike = (id: number) => {
    setLikedItems(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleCondition = (condition: string) => {
    setSelectedConditions(prev => 
      prev.includes(condition) ? prev.filter(c => c !== condition) : [...prev, condition]
    );
  };

  const togglePriceRange = (range: string) => {
    setSelectedPriceRanges(prev => 
      prev.includes(range) ? prev.filter(r => r !== range) : [...prev, range]
    );
  };

  const isPriceInRange = (price: number, range: string) => {
    if (range === 'Under $50') return price < 50;
    if (range === '$50-$100') return price >= 50 && price <= 100;
    if (range === '$100-$500') return price > 100 && price <= 500;
    if (range === 'Over $500') return price > 500;
    return false;
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesCondition = selectedConditions.length === 0 || selectedConditions.includes(product.condition);
    const matchesPrice = selectedPriceRanges.length === 0 || selectedPriceRanges.some(range => isPriceInRange(product.price, range));
    return matchesCategory && matchesCondition && matchesPrice;
  });
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e1a] via-[#151b2e] to-[#1e293b]">
      <div className="pt-16">
        {/* Enhanced Banner Section */}
        <motion.div 
          className="relative bg-gradient-to-r from-[#3b82f6] via-[#2563eb] to-[#06b6d4] text-white py-20 px-4 sm:px-6 lg:px-8 shadow-2xl overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl"
              animate={{ 
                x: [0, 50, 0],
                y: [0, 30, 0],
              }}
              transition={{ duration: 8, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-10 right-10 w-40 h-40 bg-[#06b6d4]/20 rounded-full blur-3xl"
              animate={{ 
                x: [0, -50, 0],
                y: [0, -30, 0],
              }}
              transition={{ duration: 10, repeat: Infinity }}
            />
          </div>

          <div className="max-w-7xl mx-auto text-center relative z-10">
            <motion.h1 
              className="text-5xl md:text-6xl mb-4"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Student Marketplace
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-[#e2e8f0] mb-6"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Discover amazing deals from your campus community
            </motion.p>
            <motion.div
              className="flex items-center justify-center gap-8 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#10b981] rounded-full animate-pulse"></div>
                <span>1,247+ Active Listings</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#10b981] rounded-full animate-pulse"></div>
                <span>324+ Verified Students</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
        
        {/* Category Quick Filter Tabs */}
        <motion.div 
          className="bg-[#0a0e1a] border-b border-[#1e293b] sticky top-16 z-20 shadow-lg"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 py-4 overflow-x-auto scrollbar-hide">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] text-white shadow-lg shadow-[#3b82f6]/30'
                      : 'bg-[#151b2e] text-[#cbd5e1] hover:bg-[#1e293b] border border-[#1e293b]'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
        
        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Sidebar Filters - Desktop */}
            <motion.aside 
              className="hidden lg:block lg:w-64 flex-shrink-0"
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="sticky top-32">
                <Card className="p-5 rounded-xl border border-[#1e293b] shadow-xl bg-[#0a0e1a]">
                  <div className="flex items-center gap-2 mb-5">
                    <SlidersHorizontal className="w-4 h-4 text-[#3b82f6]" />
                    <h3 className="text-white text-sm font-medium">Advanced Filters</h3>
                  </div>
                  
                  <div className="space-y-5">
                    {/* Condition Filter */}
                    <div>
                      <h4 className="text-xs text-[#cbd5e1] mb-2 font-medium">Condition</h4>
                      <div className="space-y-2">
                        {conditions.map((condition) => (
                          <div key={condition} className="flex items-center gap-2">
                            <Checkbox 
                              id={`cond-${condition}`} 
                              className="border-[#64748b] data-[state=checked]:bg-[#3b82f6]"
                              checked={selectedConditions.includes(condition)}
                              onCheckedChange={() => toggleCondition(condition)}
                            />
                            <Label htmlFor={`cond-${condition}`} className="text-sm text-[#94a3b8] cursor-pointer hover:text-[#cbd5e1] transition-colors">
                              {condition}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Price Filter */}
                    <div>
                      <h4 className="text-xs text-[#cbd5e1] mb-2 font-medium">Price Range</h4>
                      <div className="space-y-2">
                        {priceRanges.map((range) => (
                          <div key={range} className="flex items-center gap-2">
                            <Checkbox 
                              id={`price-${range}`} 
                              className="border-[#64748b] data-[state=checked]:bg-[#3b82f6]"
                              checked={selectedPriceRanges.includes(range)}
                              onCheckedChange={() => togglePriceRange(range)}
                            />
                            <Label htmlFor={`price-${range}`} className="text-sm text-[#94a3b8] cursor-pointer hover:text-[#cbd5e1] transition-colors">
                              {range}
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Sort By */}
                    <div>
                      <h4 className="text-xs text-[#cbd5e1] mb-2 font-medium">Sort By</h4>
                      <select className="w-full bg-[#151b2e] border border-[#1e293b] text-[#cbd5e1] text-sm rounded-lg px-3 py-2 focus:border-[#3b82f6] focus:outline-none transition-colors">
                        <option>Newest First</option>
                        <option>Price: Low to High</option>
                        <option>Price: High to Low</option>
                        <option>Most Popular</option>
                      </select>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.aside>
            
            {/* Mobile Filter Toggle */}
            <div className="lg:hidden">
              <Button 
                variant="outline" 
                onClick={() => setShowFilters(!showFilters)}
                className="w-full mb-4 rounded-lg bg-[#151b2e] border-[#1e293b] text-[#cbd5e1] hover:bg-[#1e293b]"
              >
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                {showFilters ? 'Hide Filters' : 'Show Filters'}
              </Button>
              
              <AnimatePresence>
                {showFilters && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="p-5 rounded-xl border border-[#1e293b] shadow-xl mb-6 bg-[#0a0e1a] overflow-hidden">
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-xs text-[#cbd5e1] mb-2 font-medium">Condition</h4>
                          <div className="space-y-2">
                            {conditions.map((condition) => (
                              <div key={condition} className="flex items-center gap-2">
                                <Checkbox 
                                  id={`mobile-cond-${condition}`} 
                                  checked={selectedConditions.includes(condition)}
                                  onCheckedChange={() => toggleCondition(condition)}
                                />
                                <Label htmlFor={`mobile-cond-${condition}`} className="text-sm text-[#94a3b8] cursor-pointer">
                                  {condition}
                                </Label>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs text-[#cbd5e1] mb-2 font-medium">Price Range</h4>
                          <div className="space-y-2">
                            {priceRanges.map((range) => (
                              <div key={range} className="flex items-center gap-2">
                                <Checkbox 
                                  id={`mobile-price-${range}`} 
                                  checked={selectedPriceRanges.includes(range)}
                                  onCheckedChange={() => togglePriceRange(range)}
                                />
                                <Label htmlFor={`mobile-price-${range}`} className="text-sm text-[#94a3b8] cursor-pointer">
                                  {range}
                                </Label>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Product Grid */}
            <div className="flex-1">
              <div className="mb-6 flex justify-between items-center">
                <motion.p 
                  className="text-[#cbd5e1] text-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <span className="text-white font-semibold">{filteredProducts.length}</span> items available
                </motion.p>
                <div className="flex items-center gap-2 text-xs text-[#64748b]">
                  <TrendingUp className="w-3 h-3" />
                  <span>Updated 2 mins ago</span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                  >
                    <Card className="overflow-hidden border border-[#1e293b] shadow-lg hover:shadow-2xl hover:shadow-[#3b82f6]/20 transition-all duration-500 rounded-2xl group bg-[#0f172a]/50 backdrop-blur-sm h-full flex flex-col relative before:absolute before:inset-0 before:rounded-2xl before:p-[1px] before:bg-gradient-to-br before:from-[#1e293b] before:via-[#1e293b] before:to-[#3b82f6]/50 before:opacity-0 group-hover:before:opacity-100 before:transition-opacity before:duration-500 before:-z-10">
                      <div className="relative overflow-hidden aspect-[4/3]">
                        {/* Featured Badge */}
                        {product.featured && (
                          <motion.div 
                            className="absolute top-3 left-3 bg-gradient-to-r from-[#f59e0b] to-[#ea580c] text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg z-20 flex items-center gap-1 uppercase tracking-wide"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: index * 0.05 + 0.2 }}
                          >
                            <Star className="w-3 h-3 fill-white" />
                            Featured
                          </motion.div>
                        )}

                        {/* Condition Badge */}
                        <div className="absolute top-3 right-3 z-20">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg border backdrop-blur-md ${
                            product.condition === 'New' || product.condition === 'Like New'
                              ? 'bg-[#10b981]/20 text-[#34d399] border-[#10b981]/30'
                              : 'bg-[#3b82f6]/20 text-[#60a5fa] border-[#3b82f6]/30'
                          }`}>
                            {product.condition}
                          </span>
                        </div>

                        {/* Image */}
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                          className="w-full h-full"
                        >
                          <ImageWithFallback 
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </motion.div>

                        {/* Hover Overlay with Actions */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                           <div className="flex gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                              <Button 
                                className="bg-white text-black hover:bg-white/90 rounded-full w-10 h-10 p-0 shadow-xl"
                                title="Quick View"
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button 
                                className="bg-[#3b82f6] text-white hover:bg-[#2563eb] rounded-full w-10 h-10 p-0 shadow-xl"
                                title="Add to Cart"
                              >
                                <ShoppingCart className="w-4 h-4" />
                              </Button>
                              <Button 
                                onClick={() => toggleLike(product.id)}
                                className={`rounded-full w-10 h-10 p-0 shadow-xl transition-colors ${
                                  likedItems.includes(product.id)
                                    ? 'bg-[#ef4444] text-white hover:bg-[#dc2626]'
                                    : 'bg-[#1e293b] text-white hover:bg-[#334155]'
                                }`}
                                title="Like"
                              >
                                <Heart className={`w-4 h-4 ${likedItems.includes(product.id) ? 'fill-current' : ''}`} />
                              </Button>
                           </div>
                        </div>
                      </div>

                      <div className="p-5 flex-1 flex flex-col gap-3">
                        <div className="flex justify-between items-start">
                           <div>
                              <p className="text-xs text-[#94a3b8] font-medium mb-1">{product.category}</p>
                              <h3 className="text-white text-lg font-semibold leading-tight group-hover:text-[#3b82f6] transition-colors line-clamp-1">{product.name}</h3>
                           </div>
                           <div className="flex items-center gap-1 bg-[#1e293b] px-2 py-1 rounded-md">
                              <Star className="w-3 h-3 fill-[#f59e0b] text-[#f59e0b]" />
                              <span className="text-xs font-bold text-white">{product.rating}</span>
                           </div>
                        </div>
                        
                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#1e293b]/50">
                           <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#3b82f6] to-[#06b6d4] flex items-center justify-center text-[10px] text-white font-bold">
                                {product.seller.charAt(0)}
                              </div>
                              <span className="text-xs text-[#94a3b8]">by {product.seller}</span>
                           </div>
                           <span className="text-xl font-bold text-white">
                             ${product.price}
                           </span>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
