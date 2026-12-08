export interface ProjectMetricRow {
  modelOrVariant: string;
  metricA: string;
  metricB: string;
  notes: string;
}

export interface LocalizedProjectContent {
  title: string;
  seoTitle: string;
  seoDescription: string;
  subtitle: string;
  categoryLabel: string;
  summary: string;
  problem: string;
  architecture: string[];
  tableHeaders: [string, string, string, string];
  resultsTable: ProjectMetricRow[];
  takeaways: string[];
}

export interface CaseStudy {
  slug: string;
  repoName: string;
  repoUrl: string;
  liveUrl?: string;
  year: string;
  programmingLanguages: string[];
  headlineMetric: {
    en: string;
    fa: string;
  };
  stack: string[];
  en: LocalizedProjectContent;
  fa: LocalizedProjectContent;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'multimodal-ai-classifier',
    repoName: 'multimodal-ai-classifier',
    repoUrl: 'https://github.com/parsa84-pb/multimodal-ai-classifier',
    liveUrl: 'https://webclassification.netlify.app/',
    year: '2026',
    programmingLanguages: ['Python', 'JavaScript'],
    headlineMetric: {
      en: 'Live 3-Model Ensemble · HF Spaces + Neon',
      fa: 'سرویس زنده ۳ مدله · HF Spaces + Neon',
    },
    stack: ['PyTorch', 'Django REST', 'Hugging Face Spaces', 'Neon Postgres', 'Neon Object Storage', 'React + Ant Design'],
    en: {
      title: 'VisionEnsemble AI: Image & Video Classifier',
      seoTitle: 'VisionEnsemble AI: PyTorch & Django App — Parsa Bishe',
      seoDescription:
        'Live multimodal image & video classifier combining ResNet50, EfficientNet-B0, and MobileNet-V3 in PyTorch with Django REST, Neon Postgres, and React UI.',
      subtitle: 'Production web app combining ResNet50, EfficientNet-B0, and MobileNet-V3 with Neon persistence',
      categoryLabel: 'Full-Stack AI Product',
      summary:
        'Live AI web app running a 3-model PyTorch soft-voting ensemble on Hugging Face Spaces, backed by Django REST Framework, Neon Postgres, Neon Object Storage for compressed WebP keyframes/thumbnails, and a React + Vite + Ant Design frontend.',
      problem:
        'Individual compact vision models can wobble on compressed video frames or ambiguous crops. Pooling complementary backbones behind a persistent web API turns raw inference into an interactive workspace with shareable history reports.',
      architecture: [
        'Inference Service (PyTorch / Torchvision on Hugging Face Spaces): Runs soft-voting across ImageNet-pretrained ResNet50, EfficientNet-B0, and MobileNet-V3, returning both combined Top-5 probabilities and per-model breakdowns.',
        'Backend API & Persistence (Django REST + Neon): Stores inference records and latency metrics in Neon Postgres while compressing uploaded images and extracted video keyframes to WebP on Neon Object Storage.',
        'Frontend Workspace (React + Vite + Ant Design): Provides image upload, one-click demo samples, URL or clip-based video keyframe sampling (up to 6 frames), and a permanent history gallery.',
      ],
      tableHeaders: ['Layer', 'Technology', 'Responsibility', 'Production Detail'],
      resultsTable: [
        {
          modelOrVariant: 'Vision Ensemble',
          metricA: 'ResNet50 + EffNet-B0 + MobileNet-V3',
          metricB: 'Soft-Voting',
          notes: 'Top-5 ensemble probabilities plus per-model confidence cards',
        },
        {
          modelOrVariant: 'Backend & Storage',
          metricA: 'Django REST on HF Spaces',
          metricB: 'Neon Postgres + S3',
          notes: 'WebP keyframe/thumbnail compression and permanent detail URLs',
        },
        {
          modelOrVariant: 'Frontend UI',
          metricA: 'React + Vite + Ant Design',
          metricB: 'Netlify Edge',
          notes: 'Image mode, video keyframe sampler, one-click demos & gallery',
        },
      ],
      takeaways: [
        'Moving thumbnails and sampled keyframes to compressed WebP objects in Neon Object Storage keeps Postgres lean and history pages fast.',
        'Exposing individual backbone scores alongside the soft-voting average makes model disagreements immediately visible.',
      ],
    },
    fa: {
      title: 'طبقه‌بند هوشمند VisionEnsemble AI (تصویر و ویدیو)',
      seoTitle: 'طبقه‌بند هوشمند VisionEnsemble AI با PyTorch | پارسا بیشه',
      seoDescription:
        'اپلیکیشن زنده هوش مصنوعی برای طبقه‌بندی تصویر و ویدیو با ترکیب ۳ مدل PyTorch، بک‌اند Django REST روی Hugging Face Spaces، دیتابیس Neon و رابط کاربری React.',
      subtitle: 'اپلیکیشن زنده با ترکیب ResNet50، EfficientNet-B0 و MobileNet-V3 و ذخیره‌سازی در Neon',
      categoryLabel: 'محصول تمام‌استک هوش مصنوعی',
      summary:
        'اپلیکیشن وب زنده مبتنی بر Soft-Voting سه‌گانه PyTorch روی Hugging Face Spaces با بک‌اند Django REST، دیتابیس Neon Postgres، ذخیره‌سازی تصاویر بندانگشتی WebP روی Neon Object Storage و رابط کاربری React + Vite + Ant Design.',
      problem:
        'تکیه بر یک مدل سبک روی فریم‌های فشرده ویدیو یا تصاویر نامتعارف گاهی ناپایدار است. ترکیب چند بک‌بون مکمل پشت یک API پایدار، بررسی خروجی و ذخیره تاریخچه را به یک محصول وب کاربردی تبدیل می‌کند.',
      architecture: [
        'سرویس استنتاج (PyTorch روی Hugging Face Spaces): اجرای Soft-Voting روی سه مدل ResNet50، EfficientNet-B0 و MobileNet-V3 و برگرداندن ۵ برچسب برتر به همراه سهم هر مدل.',
        'بک‌اند و ذخیره‌سازی (Django REST + Neon): ذخیره متادیتا و زمان اجرا در Neon Postgres و تبدیل تصاویر و فریم‌های استخراج‌شده ویدیو به WebP فشرده روی Neon Object Storage.',
        'رابط کاربری (React + Vite + Ant Design): آپلود تصویر، نمونه‌های آماده تک‌کلیکی، نمونه‌برداری تا ۶ فریم کلیدی از ویدیو و گالری گزارش‌های دائمی.',
      ],
      tableHeaders: ['لایه', 'فناوری', 'نقش در سیستم', 'جزئیات پیاده‌سازی'],
      resultsTable: [
        {
          modelOrVariant: 'موتور Ensemble',
          metricA: 'ResNet50 + EffNet-B0 + MobileNet-V3',
          metricB: 'Soft-Voting',
          notes: 'نمایش ۵ احتمال برتر و تفکیک اطمینان هر مدل',
        },
        {
          modelOrVariant: 'بک‌اند و داده',
          metricA: 'Django REST روی HF Spaces',
          metricB: 'Neon Postgres + S3',
          notes: 'ذخیره فریم‌ها و thumbnailها با فرمت WebP و لینک گزارش دائمی',
        },
        {
          modelOrVariant: 'فرانت‌اند',
          metricA: 'React + Vite + Ant Design',
          metricB: 'Netlify',
          notes: 'حالت تصویر، تحلیلگر فریم ویدیو، دموهای آماده و گالری تاریخچه',
        },
      ],
      takeaways: [
        'انتقال تصاویر بندانگشتی و فریم‌های کلیدی به Neon Object Storage با فرمت WebP، دیتابیس را سبک و لود گالری را سریع نگه می‌دارد.',
        'نمایش خروجی هر سه مدل کنار میانگین Ensemble باعث می‌شود تفاوت عملکرد مدل‌ها روی تصاویر چالشی شفاف دیده شود.',
      ],
    },
  },
  {
    slug: 'fashion-mnist-resnet',
    repoName: 'Fashion-MNIST-MLP_ResNet-Evolution',
    repoUrl: 'https://github.com/parsa84-pb/Fashion-MNIST-MLP_ResNet-Evolution',
    year: '2026',
    programmingLanguages: ['Python', 'Jupyter Notebook'],
    headlineMetric: {
      en: '95.20% Test Acc · 0% Drop @ 19.5% Pruned',
      fa: '۹۵٫۲۰٪ دقت تست · بدون افت تا ۱۹٫۵٪ هرس',
    },
    stack: ['PyTorch', 'Pre-Act ResNet', 'SE Attention', 'DropPath', 'AdamW'],
    en: {
      title: 'Fashion-MNIST: MLP to Pre-Act ResNet + SE',
      seoTitle: 'Fashion-MNIST Pre-Act ResNet + SE Benchmark — Parsa Bishe',
      seoDescription:
        'PyTorch benchmark on Fashion-MNIST comparing MLPs to Pre-Activation ResNet + SE attention (95.20% accuracy) with Pearson-correlation channel pruning tests.',
      subtitle: 'Architecture progression, feature correlation analysis, and channel pruning resilience',
      categoryLabel: 'Deep Learning & Vision',
      summary:
        'Controlled experiment across 10,000 Fashion-MNIST test images comparing baseline MLPs against a Pre-Activation ResNet with Squeeze-and-Excitation (SE) attention and Pearson-correlation channel pruning.',
      problem:
        'Standard MLPs discard 2D spatial structure, plateau early, and collapse quickly when hidden units are removed. I wanted a clean side-by-side comparison showing how residual attention blocks improve both accuracy and structural redundancy.',
      architecture: [
        'Baselines: Lightweight MLP and Pyramidal MLP trained with BatchNorm, Dropout, and Early Stopping.',
        'CNN Architecture: Pre-Activation ResNet (BatchNorm + ReLU before convolutions) with Squeeze-and-Excitation (SE) channel attention and Stochastic Depth (DropPath).',
        'Training Setup: AdamW optimizer, Cosine Annealing learning rate schedule, and Label Smoothing (0.05) for 100 epochs.',
        'Pruning Evaluation: Computed Pearson correlation matrices over final representations (64 MLP neurons vs. 512 ResNet channels) and progressively zeroed redundant features.',
      ],
      tableHeaders: ['Model', 'Test Accuracy', 'Macro F1', 'Notes'],
      resultsTable: [
        {
          modelOrVariant: 'Enhanced Lightweight MLP',
          metricA: '87.76%',
          metricB: '0.8779',
          notes: 'Test loss 0.3397 · Early stopped at epoch 17',
        },
        {
          modelOrVariant: 'Enhanced Pyramidal MLP',
          metricA: '89.30%',
          metricB: '0.8929',
          notes: 'Test loss 0.3037 · Sharp drop past 31.2% pruned; collapse at 78.1%',
        },
        {
          modelOrVariant: 'Pre-Act ResNet + SE',
          metricA: '95.20%',
          metricB: '0.9519',
          notes: '100 epochs · 0.00% drop after pruning 100/512 channels (19.5%)',
        },
      ],
      takeaways: [
        'Pre-activation residual paths paired with SE channel attention reduced Shirt vs. T-shirt confusion and lifted Macro-F1 from 0.8929 to 0.9519.',
        'Distributed 512-channel representations kept 95.14% accuracy after zeroing 100 correlated channels (19.5%), whereas the 64-unit MLP degraded past 31.2%.',
        'Includes a checkpoint evaluation mode (train = False) to reproduce confusion matrices and pruning curves without retraining.',
      ],
    },
    fa: {
      title: 'تکامل معماری در Fashion-MNIST: از MLP تا Pre-Act ResNet + SE',
      seoTitle: 'بنچمارک Fashion-MNIST: از MLP تا ResNet + SE | پارسا بیشه',
      seoDescription:
        'مقایسه تجربی MLP و Pre-Activation ResNet مجهز به توجه SE روی دیتاست Fashion-MNIST با دقت ۹۵٫۲۰٪ و تحلیل پایداری شبکه هنگام هرس کانال‌ها در PyTorch.',
      subtitle: 'مقایسه ساختاری مدل‌ها، تحلیل همبستگی ویژگی‌ها و آزمون هرس کانال‌ها',
      categoryLabel: 'یادگیری عمیق و بینایی ماشین',
      summary:
        'آزمایش کنترل‌شده روی ۱۰٬۰۰۰ تصویر تست Fashion-MNIST برای مقایسه مدل‌های پایه MLP با شبکه Pre-Activation ResNet مجهز به توجه SE و بررسی پایداری مدل هنگام هرس کانال‌ها.',
      problem:
        'شبکه‌های MLP ساختار فضایی تصویر را از دست می‌دهند و با حذف تعدادی از نورون‌ها به‌سرعت دچار افت دقت می‌شوند. هدف این پروژه بررسی دقیق تاثیر بلوک‌های رزیدوال و مکانیزم توجه روی دقت و تاب‌آوری شبکه بود.',
      architecture: [
        'مدل‌های پایه: Lightweight MLP و Pyramidal MLP با BatchNorm، Dropout و Early Stopping.',
        'معماری پیشرفته: Pre-Activation ResNet (قرارگیری BatchNorm و ReLU پیش از کانولوشن) همراه با Squeeze-and-Excitation (SE) و DropPath.',
        'آموزش: بهینه‌ساز AdamW، زمان‌بند Cosine Annealing و Label Smoothing (۰٫۰۵) در ۱۰۰ اپاک.',
        'آزمون هرس: محاسبه ماتریس همبستگی پیرسون روی بازنمایی نهایی (۶۴ نورون MLP در برابر ۵۱۲ کانال ResNet) و حذف تدریجی کانال‌های هم‌بسته.',
      ],
      tableHeaders: ['مدل', 'دقت تست', 'Macro F1', 'مشاهدات'],
      resultsTable: [
        {
          modelOrVariant: 'Enhanced Lightweight MLP',
          metricA: '۸۷٫۷۶٪',
          metricB: '۰٫۸۷۷۹',
          notes: 'لوس تست ۰٫۳۳۹۷ · توقف در اپاک ۱۷',
        },
        {
          modelOrVariant: 'Enhanced Pyramidal MLP',
          metricA: '۸۹٫۳۰٪',
          metricB: '۰٫۸۹۲۹',
          notes: 'لوس تست ۰٫۳۰۳۷ · افت محسوس از ۳۱٫۲٪ هرس و ریزش در ۷۸٫۱٪',
        },
        {
          modelOrVariant: 'Pre-Act ResNet + SE',
          metricA: '۹۵٫۲۰٪',
          metricB: '۰٫۹۵۱۹',
          notes: '۱۰۰ اپاک · بدون افت دقت با حذف ۱۰۰ از ۵۱۲ کانال (۱۹٫۵٪)',
        },
      ],
      takeaways: [
        'مسیرهای Pre-Activation همراه با توجه کانالی SE خطای بین کلاس‌های مشابه (Shirt و T-shirt) را کم کرد و Macro-F1 را به ۰٫۹۵۱۹ رساند.',
        'بازنمایی ۵۱۲ کاناله در ResNet تا ۱۹٫۵٪ هرس را با دقت ۹۵٫۱۴٪ تحمل کرد، در حالی که MLP با ۶۴ نورون بسیار شکننده‌تر بود.',
        'امکان لود مستقیم چک‌پوینت ذخیره‌شده (train = False) برای بازتولید ماتریس تداخل و نمودارهای هرس در کد قرار داده شده است.',
      ],
    },
  },
  {
    slug: 'ieee754-fpu-vhdl',
    repoName: 'ieee754-fpu-vhdl',
    repoUrl: 'https://github.com/parsa84-pb/ieee754-fpu-vhdl',
    year: '2026',
    programmingLanguages: ['VHDL'],
    headlineMetric: {
      en: 'Synthesizable IEEE-754 · Add / Mul / Div',
      fa: 'سنتزپذیر IEEE-754 · جمع / ضرب / تقسیم',
    },
    stack: ['VHDL', 'IEEE-754', 'Xilinx ISE', 'ISim', 'Digital Design'],
    en: {
      title: 'Synthesizable IEEE-754 Floating-Point Unit (VHDL)',
      seoTitle: 'IEEE-754 Floating-Point Unit in VHDL — Parsa Bishe',
      seoDescription:
        'Synthesizable 32-bit IEEE-754 FPU in VHDL featuring modular Adder, Multiplier, and Divider architectures with rounding, normalization, and ISim testbenches.',
      subtitle: 'Structural hardware implementation of single-precision Adder, Multiplier, and Divider',
      categoryLabel: 'Digital Hardware & VHDL',
      summary:
        'Modular, synthesizable VHDL implementation of a 32-bit IEEE-754 Floating-Point Unit covering addition/subtraction, multiplication, division, normalization, rounding, and zero detection.',
      problem:
        'High-level floating-point operators cannot be synthesized directly onto FPGA hardware. Designing an IEEE-754 datapath requires explicit exponent comparison, barrel shifting, two’s complement conversion, normalization, and rounding.',
      architecture: [
        'FP_adder: Built from small_ALU (exponent delta), barrel shifter, two’s complement converters (f_to_2 / two_to_sign), big_ALU, Normalize_Adjust, Rounding_Unit, is_0 zero detector, and Final_Packer.',
        'FP_multiplier: Uses a structural mantissa multiplier (frac_multiplier), Exp_Calculator with 127 bias correction, normalization, rounding, and FP_Packer.',
        'FP_divider: Dedicated division datapath managing sign, exponent subtraction, mantissa normalization, and boundary conditions.',
        'Verification: Self-checking VHDL testbenches (including FP_adder_tb.vhd) validated with Xilinx ISE / ISim waveforms.',
      ],
      tableHeaders: ['Unit', 'Submodules', 'IEEE-754 Logic', 'Verification'],
      resultsTable: [
        {
          modelOrVariant: 'FP_adder',
          metricA: 'small_ALU, big_ALU, shift, Normalize_Adjust',
          metricB: 'Zero detection (is_0) & rounding',
          notes: 'Waveform verified via FP_adder_tb.vhd',
        },
        {
          modelOrVariant: 'FP_multiplier',
          metricA: 'frac_multiplier, Exp_Calculator',
          metricB: 'Bias-127 adjustment & rounding',
          notes: 'Structural top-level integration',
        },
        {
          modelOrVariant: 'FP_divider',
          metricA: 'Mantissa & exponent division datapath',
          metricB: 'Normalization & overflow checks',
          notes: 'Testbench-ready VHDL modules',
        },
      ],
      takeaways: [
        'Decomposing each arithmetic unit into small structural blocks keeps timing paths clear and makes pipelining straightforward.',
        'Handling zero inputs and unnormalized mantissas explicitly avoids subtle rounding and sign bugs in simulation.',
      ],
    },
    fa: {
      title: 'واحد ممیز شناور IEEE-754 سنتزپذیر با VHDL',
      seoTitle: 'طراحی واحد ممیز شناور IEEE-754 در VHDL | پارسا بیشه',
      seoDescription:
        'پیاده‌سازی سخت‌افزاری و سنتزپذیر واحد ممیز شناور ۳۲ بیتی IEEE-754 به زبان VHDL شامل جمع، ضرب و تقسیم همراه با نرمال‌سازی، گردکردن و تست‌بنچ Xilinx ISE.',
      subtitle: 'طراحی سخت‌افزاری و ماژولار جمع/تفریق، ضرب و تقسیم تک‌دقتی همراه با Testbench',
      categoryLabel: 'طراحی دیجیتال و سخت‌افزار',
      summary:
        'پیاده‌سازی ساختاری و سنتزپذیر واحد محاسبات ممیز شناور ۳۲ بیتی (IEEE-754) در VHDL شامل واحدهای جمع/تفریق، ضرب، تقسیم، نرمال‌سازی، گردکردن و تشخیص صفر.',
      problem:
        'عملگرهای ممیز شناور سطح‌بالا روی FPGA سنتز نمی‌شوند و طراحی یک FPU واقعی نیازمند پیاده‌سازی دقیق هم‌ترازی توان، شیفت بشکه‌ای، تبدیل مکمل دو، نرمال‌سازی و گردکردن در سطح رجیستر است.',
      architecture: [
        'FP_adder: متشکل از small_ALU برای اختلاف توان، شیفت‌دهنده بشکه‌ای، مبدل‌های مکمل دو، big_ALU، واحد نرمال‌سازی، Rounding_Unit، تشخیص صفر (is_0) و Final_Packer.',
        'FP_multiplier: ضرب‌کننده آرایه‌ای مانتیس (frac_multiplier)، محاسبه توان با اصلاح بایاس ۱۲۷، نرمال‌سازی و گردکردن.',
        'FP_divider: مسیر داده تقسیم شامل محاسبه علامت، توان، نرمال‌سازی مانتیس و کنترل سرریز/زیرریز.',
        'تست و شبیه‌سازی: بررسی شکل موج با تست‌بنچ‌های VHDL (از جمله FP_adder_tb.vhd) در محیط Xilinx ISE / ISim.',
      ],
      tableHeaders: ['واحد', 'زیرماژول‌ها', 'منطق IEEE-754', 'وضعیت تست'],
      resultsTable: [
        {
          modelOrVariant: 'FP_adder',
          metricA: 'small_ALU, big_ALU, shift, Normalize_Adjust',
          metricB: 'تشخیص صفر (is_0) و گردکردن',
          notes: 'تاییدشده با شبیه‌سازی FP_adder_tb.vhd',
        },
        {
          modelOrVariant: 'FP_multiplier',
          metricA: 'frac_multiplier, Exp_Calculator',
          metricB: 'اصلاح بایاس ۱۲۷ و گردکردن حاصل‌ضرب',
          notes: 'یکپارچه‌سازی ساختاری سطح بالا',
        },
        {
          modelOrVariant: 'FP_divider',
          metricA: 'مسیر داده تقسیم مانتیس و توان',
          metricB: 'نرمال‌سازی و بررسی سرریز',
          notes: 'ماژول‌های آماده شبیه‌سازی',
        },
      ],
      takeaways: [
        'تفکیک ساختاری واحدها به زیرماژول‌های مستقل، تحلیل مسیر بحرانی و اضافه کردن Pipeline را ساده می‌کند.',
        'مدیریت صریح ورودی‌های صفر و حالات مرزی مانع خطاهای پنهان در شبیه‌سازی موج می‌شود.',
      ],
    },
  },
  {
    slug: 'bbcsport-rnn-classifier',
    repoName: 'BBCsports-text-rnn-classifier',
    repoUrl: 'https://github.com/parsa84-pb/BBCsports-text-rnn-classifier',
    year: '2026',
    programmingLanguages: ['Python', 'Jupyter Notebook'],
    headlineMetric: {
      en: '100% ID Acc · 40% OOD (GRU) · MAX_LEN Ablation',
      fa: '۱۰۰٪ دقت تست · ۴۰٪ در OOD (مدل GRU)',
    },
    stack: ['PyTorch', 'LSTM', 'GRU', 'NLP', 'OOD Testing'],
    en: {
      title: 'BBCSport Text Classification: LSTM vs. GRU',
      seoTitle: 'BBCSport NLP: LSTM vs. GRU & OOD Test — Parsa Bishe',
      seoDescription:
        'PyTorch NLP comparison of LSTM and GRU on BBCSport articles with pre-padding, Temporal Global Max Pooling, sequence-length ablations, and OOD stress tests.',
      subtitle: 'Sequence-length tradeoffs, pre-padding with global max pooling, and OOD generalization',
      categoryLabel: 'NLP & Sequence Modeling',
      summary:
        'PyTorch NLP comparison of LSTM and GRU architectures across 737 BBCSport articles, pairing standard test evaluation with a 30-sample out-of-distribution (OOD) benchmark and MAX_LEN ablation.',
      problem:
        'Perfect test accuracy on small news corpora often conceals majority-class bias and sensitivity to sequence truncation. The goal was to check how LSTM and GRU compare in parameter count, truncation sensitivity, and unfamiliar OOD inputs.',
      architecture: [
        'Preprocessing: 737 documents across 5 sports classes (Football 36.0%, Rugby 19.9%, Cricket 16.8%, Athletics 13.7%, Tennis 13.6%), tokenized with explicit <UPPER> proper-noun markers and pre-padded to MAX_LEN = 567.',
        'Backbone: 300-dim embeddings → 256-unit recurrent layer → Temporal Global Max Pooling.',
        'Variants: 4-gate LSTM (3,294,277 params, Dropout 0.4) vs. 2-gate GRU (3,151,429 params, Dropout 0.5) trained with Adam and ReduceLROnPlateau.',
        'Evaluation: 70/15/15 split + 30-sample OOD stress test + MAX_LEN sweep (100 vs. 567 vs. 700).',
      ],
      tableHeaders: ['Experiment', 'In-Dist Accuracy', 'OOD (30 samples)', 'Parameters / Observation'],
      resultsTable: [
        {
          modelOrVariant: 'LSTM (MAX_LEN=567)',
          metricA: '100.00%',
          metricB: '36.67%',
          notes: '3,294,277 params · Peak at epoch 31',
        },
        {
          modelOrVariant: 'GRU (MAX_LEN=567)',
          metricA: '99.11%',
          metricB: '40.00%',
          notes: '3,151,429 params · Better OOD generalization',
        },
        {
          modelOrVariant: 'MAX_LEN = 100 / 700',
          metricA: '83.93% / 89.29%',
          metricB: '—',
          notes: '567 balances context retention vs. padding noise',
        },
      ],
      takeaways: [
        'While LSTM reached 100.00% on the standard split, the smaller GRU generalized better on unfamiliar OOD headlines (40.00% vs. 36.67%).',
        'OOD failure analysis showed both models defaulting toward the largest training class (Football, 36%) on ambiguous inputs.',
        'Pre-padding combined with Temporal Global Max Pooling preserved early-article cues without diluting the pooled feature vector.',
      ],
    },
    fa: {
      title: 'طبقه‌بندی متون BBCSport: مقایسه LSTM و GRU',
      seoTitle: 'طبقه‌بندی متن BBCSport: مقایسه LSTM و GRU | پارسا بیشه',
      seoDescription:
        'مقایسه معماری‌های LSTM و GRU در PyTorch روی اخبار BBCSport همراه با بررسی طول توالی (MAX_LEN)، تکنیک Pre-padding و ارزیابی تعمیم‌پذیری روی داده‌های OOD.',
      subtitle: 'بررسی تاثیر طول توالی، Pre-padding و ارزیابی تعمیم‌پذیری روی داده‌های OOD',
      categoryLabel: 'پردازش زبان طبیعی (NLP)',
      summary:
        'مقایسه مدل‌های LSTM و GRU در PyTorch روی ۷۳۷ مقاله خبری BBCSport در ۵ دسته ورزشی، همراه با بنچمارک ۳۰ نمونه‌ای OOD و بررسی تاثیر طول توالی (MAX_LEN Ablation).',
      problem:
        'دقت ۱۰۰ درصدی روی دیتاست‌های کوچک خبری می‌تواند سوگیری به کلاس غالب و حساسیت به برش متن را پنهان کند. هدف این پروژه سنجش عملکرد واقعی LSTM و GRU از نظر تعداد پارامتر، طول توالی و داده‌های خارج از توزیع (OOD) بود.',
      architecture: [
        'پیش‌پردازش: ۷۳۷ سند در ۵ کلاس (فوتبال ۳۶٪، راگبی ۱۹٫۹٪، کریکت ۱۶٫۸٪، دوومیدانی ۱۳٫۷٪ و تنیس ۱۳٫۶٪) با توکن <UPPER> برای اسامی خاص و Pre-padding با MAX_LEN = 567.',
        'معماری: لایه Embedding با بعد ۳۰۰ ← لایه بازگشتی ۲۵۶ واحدی ← Temporal Global Max Pooling.',
        'مقایسه: LSTM چهارگیته (۳٬۲۹۴٬۲۷۷ پارامتر) در برابر GRU دوگیته (۳٬۱۵۱٬۴۲۹ پارامتر) با Adam و ReduceLROnPlateau.',
        'ارزیابی: تقسیم ۷۰/۱۵/۱۵ + بنچمارک ۳۰ نمونه‌ای OOD + آزمایش MAX_LEN روی مقادیر ۱۰۰، ۵۶۷ و ۷۰۰.',
      ],
      tableHeaders: ['مدل / آزمایش', 'دقت هم‌توزیع', 'بنچمارک OOD', 'پارامترها و نتیجه'],
      resultsTable: [
        {
          modelOrVariant: 'LSTM (MAX_LEN=567)',
          metricA: '۱۰۰٫۰۰٪',
          metricB: '۳۶٫۶۷٪',
          notes: '۳٬۲۹۴٬۲۷۷ پارامتر · همگرایی در اپاک ۳۱',
        },
        {
          modelOrVariant: 'GRU (MAX_LEN=567)',
          metricA: '۹۹٫۱۱٪',
          metricB: '۴۰٫۰۰٪',
          notes: '۳٬۱۵۱٬۴۲۹ پارامتر · تعمیم بهتر در داده‌های OOD',
        },
        {
          modelOrVariant: 'MAX_LEN = 100 / 700',
          metricA: '۸۳٫۹۳٪ / ۸۹٫۲۹٪',
          metricB: '—',
          notes: 'طول ۵۶۷ بهترین تعادل بین حفظ بافت متن و نویز padding بود',
        },
      ],
      takeaways: [
        'هرچند LSTM در تست هم‌توزیع به ۱۰۰٪ رسید، اما مدل سبک‌تر GRU روی تیترهای ناآشنای OOD عملکرد بهتری ثبت کرد (۴۰٪ در برابر ۳۶٫۶۷٪).',
        'بررسی خطاهای OOD نشان داد هر دو مدل در متون مبهم به سمت کلاس پرتکرارتر (فوتبال با ۳۶٪ سهم داده) گرایش دارند.',
        'ترکیب Pre-padding و Temporal Global Max Pooling باعث حفظ سیگنال‌های ابتدای مقاله در بردار نهایی شد.',
      ],
    },
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((p) => p.slug === slug);
}
