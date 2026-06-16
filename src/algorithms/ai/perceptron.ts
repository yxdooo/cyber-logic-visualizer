export interface DataPoint {
  x: number; // Normalize edilmiş koordinat (0 ile 100 arası)
  y: number;
  label: 1 | -1; // Sınıfı (1: Mavi, -1: Kırmızı)
}

export interface PerceptronFrame {
  epoch: number;
  points: DataPoint[];
  w1: number;
  w2: number;
  bias: number;
  currentPointIndex: number; // O an eğitilen nokta (-1 ise epoch arası/sonu)
  errorCount: number;
  stepDescription: string;
  isTrained: boolean;
}

// Görsel düzlemde kesin bir çizgiyle ayrılabilen rastgele noktalar üreten yardımcı fonksiyon
export function generateLinearData(count: number = 20): DataPoint[] {
  const points: DataPoint[] = [];
  // Hayali bir ayırıcı çizgi: y = x + r (noktaları bu çizginin altına ve üstüne dağıtacağız)
  for (let i = 0; i < count; i++) {
    const x = Math.floor(Math.random() * 80) + 10;
    const y = Math.floor(Math.random() * 80) + 10;
    
    // Çizginin üstündekiler 1 (Blue), altındakiler -1 (Red) olsun (Araya 5 birimlik güvenli bölge koyalım)
    if (y > x + 5) {
      points.push({ x, y, label: 1 });
    } else if (y < x - 5) {
      points.push({ x, y, label: -1 });
    } else {
      i--; // Güvenli bölgeye düşerse tekrar üret
    }
  }
  return points;
}

export function generatePerceptronFrames(points: DataPoint[], learningRate: number = 0.1, maxEpochs: number = 10): PerceptronFrame[] {
  const frames: PerceptronFrame[] = [];
  
  // Ağırlıkları ve bias'ı küçük rastgele değerlerle başlatıyoruz
  let w1 = 0.3;
  let w2 = -0.2;
  let bias = 0.1;
  
  frames.push({
    epoch: 0, points, w1, w2, bias, currentPointIndex: -1, errorCount: 0,
    stepDescription: "Perceptron initialized with random weights and bias. Ready to start training.",
    isTrained: false
  });

  for (let epoch = 1; epoch <= maxEpochs; epoch++) {
    let globalErrorCount = 0;

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      
      // İleri Besleme (Forward Pass): Aktivasyon fonksiyonu -> f(w1*x1 + w2*x2 + b)
      const sum = w1 * p.x + w2 * p.y + bias;
      const prediction = sum >= 0 ? 1 : -1;
      const error = p.label - prediction;

      if (error !== 0) {
        globalErrorCount++;
        // Ağırlık Güncelleme (Perceptron Learning Rule)
        w1 += learningRate * error * p.x;
        w2 += learningRate * error * p.y;
        bias += learningRate * error;

        frames.push({
          epoch, points, w1, w2, bias, currentPointIndex: i, errorCount: globalErrorCount,
          stepDescription: `Epoch ${epoch}: Misclassification detected at Point [${p.x}, ${p.y}]. Adjusting weights and decision boundary.`,
          isTrained: false
        });
      } else {
        frames.push({
          epoch, points, w1, w2, bias, currentPointIndex: i, errorCount: globalErrorCount,
          stepDescription: `Epoch ${epoch}: Point [${p.x}, ${p.y}] classified correctly. Synaptic weights are stable.`,
          isTrained: false
        });
      }
    }

    // Eğer bir epoch boyunca hiç hata yapılmadıysa, model mükemmel ayrımı öğrenmiştir!
    if (globalErrorCount === 0) {
      frames.push({
        epoch, points, w1, w2, bias, currentPointIndex: -1, errorCount: 0,
        stepDescription: `Convergence reached at Epoch ${epoch}! The decision boundary perfectly separates the dataset.`,
        isTrained: true
      });
      return frames;
    }
  }

  // Maksimum epoch bittiğinde eğitim sonu karesi
  frames.push({
    epoch: maxEpochs, points, w1, w2, bias, currentPointIndex: -1, errorCount: 0,
    stepDescription: "Training epoch limit reached. Perceptron optimization cycle complete.",
    isTrained: true
  });

  return frames;
}
