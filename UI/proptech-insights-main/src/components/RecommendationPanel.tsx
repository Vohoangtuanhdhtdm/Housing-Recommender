import { X, Brain, AlertCircle, Sparkles, User } from "lucide-react";
import { RecommendedProperty, Property } from "@/data/mockProperties";
import RecommendedCard from "./RecommendedCard";
import LoadingSpinner from "./LoadingSpinner";
import { Button } from "@/components/ui/button";

interface RecommendationPanelProps {
  isOpen: boolean;
  onClose: () => void;
  recommendations: RecommendedProperty[];
  isLoading: boolean;
  error: string | null;
  selectedProperty: Property | null;
}

const RecommendationPanel = ({
  isOpen,
  onClose,
  recommendations,
  isLoading,
  error,
  selectedProperty,
}: RecommendationPanelProps) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Lớp nền mờ */}
      <div
        className="fixed inset-0 bg-background/60 backdrop-blur-sm z-40 fade-in"
        onClick={onClose}
      />

      {/* Bảng điều khiển (Panel) */}
      <div className="glass-panel slide-in-right">
        <div className="h-full flex flex-col">
          {/* Tiêu đề */}
          <div className="flex-shrink-0 p-6 border-b border-border/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center pulse-glow">
                  <Brain className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-lg text-foreground">
                    AI Gợi Ý
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Top 5 bất động sản tương tự
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="rounded-full hover:bg-secondary"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Thông tin bất động sản đang chọn */}
            {selectedProperty && (
              <div className="mt-4 p-3 rounded-lg bg-secondary/30 border border-border/30">
                <p className="text-xs text-muted-foreground mb-1">
                  Dựa trên lựa chọn của bạn:
                </p>
                <p className="font-medium text-foreground">
                  {selectedProperty.city}, {selectedProperty.state}
                </p>
              </div>
            )}
          </div>

          {/* Nội dung chính */}
          <div className="flex-1 overflow-y-auto p-6">
            {isLoading && (
              <LoadingSpinner size="lg" text="AI đang phân tích dữ liệu..." />
            )}

            {error && (
              <div className="glass-card p-6 border-destructive/30">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-5 h-5 text-destructive" />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-1">
                      Lỗi Kết Nối
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {error}
                    </p>
                    <p className="text-xs text-muted-foreground italic">
                      Vui lòng kiểm tra Server Backend tại{" "}
                      <code className="px-1.5 py-0.5 rounded bg-secondary text-primary text-xs non-italic">
                        http://127.0.0.1:8000
                      </code>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {!isLoading && !error && recommendations.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-6">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <p className="text-sm text-muted-foreground">
                    Tìm thấy {recommendations.length} kết quả phù hợp
                  </p>
                </div>
                {recommendations.map((property, index) => (
                  <RecommendedCard
                    key={property.id}
                    property={property}
                    index={index}
                  />
                ))}
              </div>
            )}

            {!isLoading && !error && recommendations.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground">
                  Không tìm thấy gợi ý phù hợp
                </p>
              </div>
            )}
          </div>

          {/* Chân trang - Chèn tên của bạn ở đây */}
          <div className="flex-shrink-0 p-6 border-t border-border/50 bg-secondary/10">
            <div className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-1.5">
                <User className="w-3 h-3 text-primary" />
                <span className="text-[10px] font-bold text-foreground uppercase tracking-widest">
                  Phát triển bởi Võ Hoàng Tuấn
                </span>
              </div>
              <p className="text-[10px] text-muted-foreground">
                Sử dụng thuật toán Content-Based Filtering
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RecommendationPanel;
