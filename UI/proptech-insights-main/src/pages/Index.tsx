import { useState } from "react";
import { Home, TrendingUp, Database, Brain, User } from "lucide-react";
import Header from "@/components/Header";
import PropertyCard from "@/components/PropertyCard";
import RecommendationPanel from "@/components/RecommendationPanel";
import { mockProperties } from "@/data/mockProperties";
import { useRecommendations } from "@/hooks/useRecommendations";

const Index = () => {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const {
    recommendations,
    isLoading,
    error,
    selectedProperty,
    fetchRecommendations,
    clearRecommendations,
  } = useRecommendations();

  const handleViewSimilar = async (houseId: number) => {
    setIsPanelOpen(true);
    await fetchRecommendations(houseId);
  };

  const handleClosePanel = () => {
    setIsPanelOpen(false);
    clearRecommendations();
  };

  const stats = [
    { icon: Home, label: "Bất động sản", value: mockProperties.length },
    { icon: TrendingUp, label: "Giá trung bình", value: "18 tỷ" },
    { icon: Database, label: "Dữ liệu", value: "6 Đặc trưng" },
    { icon: Brain, label: "Thuật toán", value: "CBF" },
  ];

  return (
    <div className="min-h-screen hero-pattern">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12 pt-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Brain className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              Bản Demo Gợi Ý Dựa Trên Nội Dung (CBF)
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-foreground">Gợi Ý </span>
            <span className="gradient-text">Bất Động Sản</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Khám phá các căn hộ và tìm kiếm những lựa chọn tương tự thông qua
            công cụ AI của chúng tôi. Nhấn "Xem tương tự" để tìm 5 kết quả phù
            hợp nhất kèm điểm số tương quan.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="glass-card p-4 text-center animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold font-display gradient-text">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Section Title */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 rounded-full bg-gradient-to-b from-primary to-accent" />
          <h2 className="font-display text-2xl font-bold text-foreground">
            Danh Sách Bất Động Sản
          </h2>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {mockProperties.map((property, index) => (
            <div
              key={property.id}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <PropertyCard
                property={property}
                onViewSimilar={handleViewSimilar}
                isLoading={isLoading && selectedProperty?.id === property.id}
              />
            </div>
          ))}
        </div>

        {/* Info Section & Footer Credit */}
        <div className="mt-16 space-y-8">
          <div className="glass-card p-8 text-center">
            <h3 className="font-display text-xl font-bold text-foreground mb-3">
              Cơ Chế Hoạt Động
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm leading-relaxed">
              Bản demo này sử dụng thuật toán{" "}
              <strong className="text-primary">
                Lọc dựa trên nội dung (Content-Based Filtering)
              </strong>
              để tìm các bất động sản tương đồng. Hệ thống phân tích các yếu tố
              như vị trí, giá cả, diện tích và tiện nghi để tính toán{" "}
              <strong className="text-primary">điểm tương đồng</strong> và trả
              về 5 kết quả tốt nhất.
            </p>
          </div>

          {/* Copyright Section - Tên của bạn ở đây */}
          <div className="flex flex-col items-center justify-center gap-2 pb-8">
            <div className="flex items-center gap-2 text-muted-foreground">
              <User className="w-4 h-4" />
              <span className="text-sm italic">Người phát triển: </span>
              <span className="text-sm font-bold text-primary tracking-wide">
                Võ Hoàng Tuấn
              </span>
            </div>
            <p className="text-xs text-muted-foreground/60">
              © 2026 - Dự án Gợi ý Bất động sản AI
            </p>
          </div>
        </div>
      </main>

      {/* Recommendation Panel */}
      <RecommendationPanel
        isOpen={isPanelOpen}
        onClose={handleClosePanel}
        recommendations={recommendations}
        isLoading={isLoading}
        error={error}
        selectedProperty={selectedProperty}
      />
    </div>
  );
};

export default Index;
