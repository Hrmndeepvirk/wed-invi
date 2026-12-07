import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../core/constants/app_colors.dart';
import '../../core/constants/app_text_styles.dart';
import '../../core/constants/wedding_data.dart';

class HeroSection extends StatefulWidget {
  const HeroSection({super.key});

  @override
  State<HeroSection> createState() => _HeroSectionState();
}

class _HeroSectionState extends State<HeroSection>
    with SingleTickerProviderStateMixin {
  late final AnimationController _heartCtrl = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 1600),
  )..repeat(reverse: true);

  @override
  void dispose() {
    _heartCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final size = MediaQuery.of(context).size;
    final isMobile = size.width < 700;

    return Container(
      width: double.infinity,
      constraints: BoxConstraints(minHeight: size.height),
      decoration: const BoxDecoration(gradient: AppColors.bgGradient),
      child: Stack(
        alignment: Alignment.center,
        children: [
          _Orb(Alignment.topLeft,    500, 500, AppColors.gold.withValues(alpha: 0.07)),
          _Orb(Alignment.bottomRight,400, 400, AppColors.roseGold.withValues(alpha: 0.08)),
          _Orb(Alignment.center,     300, 300, AppColors.gold.withValues(alpha: 0.04)),

          ..._corners(),

          Padding(
            padding: EdgeInsets.symmetric(
              horizontal: isMobile ? 24 : 60,
              vertical: 100,
            ),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                ShaderMask(
                  shaderCallback: (b) => AppColors.goldGradient.createShader(b),
                  child: Text('ੴ',
                    style: TextStyle(
                      fontFamily: 'NotoSerifGurmukhi',
                      fontSize: isMobile ? 64 : 88,
                      color: Colors.white,
                    ),
                  ),
                )
                    .animate()
                    .fadeIn(duration: 900.ms, delay: 200.ms)
                    .scale(begin: const Offset(0.6, 0.6), end: const Offset(1, 1),
                           curve: Curves.elasticOut),

                const SizedBox(height: 16),

                Text(
                  'With the blessings of Waheguru Ji',
                  style: AppTextStyles.heroBless,
                  textAlign: TextAlign.center,
                )
                    .animate()
                    .fadeIn(duration: 800.ms, delay: 500.ms),

                SizedBox(height: isMobile ? 32 : 48),

                _CouplePhotoPlaceholder(isMobile: isMobile),

                SizedBox(height: isMobile ? 32 : 48),

                Wrap(
                  alignment: WrapAlignment.center,
                  crossAxisAlignment: WrapCrossAlignment.center,
                  spacing: 24,
                  runSpacing: 12,
                  children: [
                    _NameColumn(
                      name: WeddingConfig.brideFirst,
                      namePunjabi: WeddingConfig.brideNamePunjabi,
                      delay: 600.ms,
                    ),

                    AnimatedBuilder(
                      animation: _heartCtrl,
                      builder: (_, child) => Transform.scale(
                        scale: 1.0 + _heartCtrl.value * 0.12,
                        child: Text(
                          '♡',
                          style: TextStyle(
                            fontSize: isMobile ? 36 : 48,
                            color: AppColors.roseGold,
                          ),
                        ),
                      ),
                    ),

                    _NameColumn(
                      name: WeddingConfig.groomFirst,
                      namePunjabi: WeddingConfig.groomNamePunjabi,
                      delay: 750.ms,
                    ),
                  ],
                ),

                const SizedBox(height: 20),

                _GoldDivider()
                    .animate()
                    .fadeIn(duration: 600.ms, delay: 900.ms)
                    .scaleX(begin: 0, end: 1),

                const SizedBox(height: 20),

                Text(
                  'request the honour of your presence',
                  style: AppTextStyles.display(
                    size: isMobile ? 13 : 15,
                    weight: FontWeight.w300,
                    color: AppColors.textMuted,
                    letterSpacing: 3,
                    style: FontStyle.italic,
                  ),
                  textAlign: TextAlign.center,
                )
                    .animate()
                    .fadeIn(duration: 700.ms, delay: 1000.ms),

                const SizedBox(height: 28),

                _DateCard()
                    .animate()
                    .fadeIn(duration: 700.ms, delay: 1100.ms)
                    .slideY(begin: 0.3, end: 0),

                const SizedBox(height: 48),

                _ScrollIndicator()
                    .animate(onPlay: (c) => c.repeat(reverse: true))
                    .moveY(begin: 0, end: 8, duration: 1200.ms, curve: Curves.easeInOut),
              ],
            ),
          ),
        ],
      ),
    );
  }

  List<Widget> _corners() {
    const style = BorderSide(color: Color(0x30C9A84C), width: 1);
    return [
      Positioned(
        top: 24, left: 24,
        child: SizedBox(width: 40, height: 40,
            child: CustomPaint(painter: _CornerPainter(topLeft: true, style: style))),
      ),
      Positioned(
        top: 24, right: 24,
        child: SizedBox(width: 40, height: 40,
            child: CustomPaint(painter: _CornerPainter(topLeft: false, style: style))),
      ),
    ];
  }
}


class _NameColumn extends StatelessWidget {
  const _NameColumn({required this.name, required this.namePunjabi, required this.delay});
  final String name, namePunjabi;
  final Duration delay;

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).size.width < 700;
    return Column(
      children: [
        ShaderMask(
          shaderCallback: (b) => AppColors.goldGradient.createShader(b),
          child: Text(name,
              style: AppTextStyles.script(size: isMobile ? 48 : 68, color: Colors.white)),
        ),
        Text(namePunjabi,
            style: AppTextStyles.punjabi(size: 12,
                color: AppColors.gold.withValues(alpha: 0.6), letterSpacing: 2)),
      ],
    ).animate().fadeIn(duration: 800.ms, delay: delay);
  }
}

class _CouplePhotoPlaceholder extends StatelessWidget {
  const _CouplePhotoPlaceholder({required this.isMobile});
  final bool isMobile;

  @override
  Widget build(BuildContext context) {
    final w = isMobile ? double.infinity : 520.0;
    final h = isMobile ? 260.0 : 360.0;
    return Container(
      width: w,
      height: h,
      constraints: const BoxConstraints(maxWidth: 560),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(24),
        gradient: const LinearGradient(
          colors: [Color(0xFFEDE0CC), Color(0xFFD4B896), Color(0xFFEDE0CC)],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
        border: Border.all(color: AppColors.gold.withValues(alpha: 0.25)),
        boxShadow: [
          BoxShadow(
            color: AppColors.gold.withValues(alpha: 0.15),
            blurRadius: 40,
            offset: const Offset(0, 12),
          ),
        ],
      ),
      child: Stack(
        alignment: Alignment.center,
        children: [
          Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(Icons.favorite_rounded,
                  size: 40, color: AppColors.roseGold.withValues(alpha: 0.4)),
              const SizedBox(height: 12),
              Text('Add couple.jpg to assets/images/',
                  style: AppTextStyles.ui(
                      size: 12, color: AppColors.textMuted.withValues(alpha: 0.5))),
            ],
          ),
          Positioned.fill(
            child: Container(
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(24),
                gradient: LinearGradient(
                  colors: [
                    AppColors.bgPrimary.withValues(alpha: 0.1),
                    Colors.transparent,
                    AppColors.bgPrimary.withValues(alpha: 0.1),
                  ],
                ),
              ),
            ),
          ),
        ],
      ),
    )
        .animate()
        .fadeIn(duration: 1000.ms, delay: 300.ms)
        .scale(begin: const Offset(0.96, 0.96), end: const Offset(1, 1));
  }
}

class _GoldDivider extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        Container(
          width: 60,
          height: 1,
          decoration: BoxDecoration(
            gradient: LinearGradient(
              colors: [Colors.transparent, AppColors.gold.withValues(alpha: 0.6)],
            ),
          ),
        ),
        const SizedBox(width: 10),
        Text('✦', style: TextStyle(color: AppColors.gold, fontSize: 10)),
        const SizedBox(width: 10),
        Container(
          width: 60,
          height: 1,
          decoration: BoxDecoration(
            gradient: LinearGradient(
              colors: [AppColors.gold.withValues(alpha: 0.6), Colors.transparent],
            ),
          ),
        ),
      ],
    );
  }
}

class _DateCard extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(16),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
        decoration: BoxDecoration(
          color: Colors.white.withValues(alpha: 0.75),
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: AppColors.gold.withValues(alpha: 0.28)),
          boxShadow: [
            BoxShadow(
              color: AppColors.gold.withValues(alpha: 0.12),
              blurRadius: 24,
              offset: const Offset(0, 8),
            ),
          ],
        ),
        child: Column(
          children: [
            Text(
              WeddingConfig.weddingDateStr,
              style: AppTextStyles.display(
                  size: 18, weight: FontWeight.w400, color: AppColors.textPrimary),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 4),
            Text(
              WeddingConfig.weddingDatePunjabi,
              style: AppTextStyles.punjabi(
                  size: 12, color: AppColors.gold.withValues(alpha: 0.7)),
            ),
          ],
        ),
      ),
    );
  }
}

class _ScrollIndicator extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Container(
          width: 22,
          height: 36,
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(11),
            border: Border.all(
              color: AppColors.gold.withValues(alpha: 0.4),
              width: 1.5,
            ),
          ),
          child: Align(
            alignment: const Alignment(0, -0.4),
            child: Container(
              width: 3,
              height: 7,
              decoration: BoxDecoration(
                color: AppColors.gold,
                borderRadius: BorderRadius.circular(2),
              ),
            ),
          ),
        ),
        const SizedBox(height: 6),
        Text('scroll',
            style: AppTextStyles.ui(
                size: 9, letterSpacing: 3, color: AppColors.gold.withValues(alpha: 0.5))),
      ],
    );
  }
}

class _Orb extends StatelessWidget {
  const _Orb(this.alignment, this.w, this.h, this.color);
  final AlignmentGeometry alignment;
  final double w, h;
  final Color color;

  @override
  Widget build(BuildContext context) => Positioned.fill(
    child: Align(
      alignment: alignment,
      child: Container(
        width: w,
        height: h,
        decoration: BoxDecoration(
          shape: BoxShape.circle,
          gradient: RadialGradient(colors: [color, Colors.transparent]),
        ),
      ),
    ),
  );
}

class _CornerPainter extends CustomPainter {
  const _CornerPainter({required this.topLeft, required this.style});
  final bool topLeft;
  final BorderSide style;

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = style.color
      ..strokeWidth = style.width
      ..style = PaintingStyle.stroke;
    if (topLeft) {
      canvas.drawLine(Offset.zero, Offset(size.width, 0), paint);
      canvas.drawLine(Offset.zero, Offset(0, size.height), paint);
    } else {
      canvas.drawLine(Offset(size.width, 0), Offset.zero, paint);
      canvas.drawLine(Offset(size.width, 0), Offset(size.width, size.height), paint);
    }
  }

  @override
  bool shouldRepaint(_) => false;
}
