import 'dart:math';
import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:get/get.dart';
import '../../controllers/countdown_controller.dart';
import '../../core/constants/app_colors.dart';
import '../../core/constants/app_text_styles.dart';
import '../../core/constants/wedding_data.dart';
import '../../shared/widgets/section_header.dart';

class CountdownSection extends StatelessWidget {
  const CountdownSection({super.key});

  @override
  Widget build(BuildContext context) {
    final ctrl = Get.find<CountdownController>();
    final isMobile = MediaQuery.of(context).size.width < 600;

    return Container(
      padding: EdgeInsets.symmetric(
        vertical: 80,
        horizontal: isMobile ? 24 : 60,
      ),
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [
            AppColors.bgPrimary,
            AppColors.bgSecondary.withValues(alpha: 0.8),
            AppColors.bgPrimary,
          ],
        ),
      ),
      child: Column(
        children: [
          const SectionHeader(
            punjabi: 'ਕਿੰਨਾ ਸਮਾਂ ਬਾਕੀ ਹੈ',
            title: 'Counting Down',
            subtitle: 'To the most beautiful day — ${WeddingConfig.weddingDateStr}',
          ),
          const SizedBox(height: 56),

          Obx(() => Wrap(
            alignment: WrapAlignment.center,
            spacing: isMobile ? 16 : 32,
            runSpacing: 24,
            children: [
              _CountUnit(value: ctrl.days.value,    label: 'Days',    labelP: 'ਦਿਨ',   max: 365, delay: 0),
              _CountUnit(value: ctrl.hours.value,   label: 'Hours',   labelP: 'ਘੰਟੇ',  max: 24,  delay: 1),
              _CountUnit(value: ctrl.minutes.value, label: 'Minutes', labelP: 'ਮਿੰਟ',  max: 60,  delay: 2),
              _CountUnit(value: ctrl.seconds.value, label: 'Seconds', labelP: 'ਸਕਿੰਟ', max: 60,  delay: 3),
            ],
          )),

          const SizedBox(height: 48),
          Text(
            'ਆਨੰਦੁ ਭਇਆ ਮੇਰੀ ਮਾਏ',
            style: AppTextStyles.punjabi(size: 18, color: AppColors.gold.withValues(alpha: 0.7)),
            textAlign: TextAlign.center,
          )
              .animate()
              .fadeIn(duration: 800.ms, delay: 600.ms),
        ],
      ),
    );
  }
}

class _CountUnit extends StatelessWidget {
  const _CountUnit({
    required this.value,
    required this.label,
    required this.labelP,
    required this.max,
    required this.delay,
  });

  final int value, max, delay;
  final String label, labelP;

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).size.width < 600;
    final size = isMobile ? 100.0 : 130.0;
    final fontSize = isMobile ? 28.0 : 36.0;
    final progress = value / max;

    return SizedBox(
      width: size,
      child: Column(
        children: [
          SizedBox(
            width: size,
            height: size,
            child: Stack(
              alignment: Alignment.center,
              children: [
                CustomPaint(
                  size: Size(size, size),
                  painter: _RingPainter(
                    progress: progress,
                    bgColor: AppColors.gold.withValues(alpha: 0.1),
                    fgGradient: AppColors.goldGradient,
                  ),
                ),
                Container(
                  width: size * 0.68,
                  height: size * 0.68,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    color: Colors.white.withValues(alpha: 0.8),
                    border: Border.all(color: AppColors.gold.withValues(alpha: 0.15)),
                    boxShadow: [
                      BoxShadow(
                        color: AppColors.gold.withValues(alpha: 0.12),
                        blurRadius: 20,
                      ),
                    ],
                  ),
                  child: Center(
                    child: AnimatedSwitcher(
                      duration: 350.ms,
                      transitionBuilder: (child, anim) => ScaleTransition(
                        scale: anim,
                        child: FadeTransition(opacity: anim, child: child),
                      ),
                      child: ShaderMask(
                        key: ValueKey(value),
                        shaderCallback: (b) => AppColors.goldGradient.createShader(b),
                        child: Text(
                          value.toString().padLeft(2, '0'),
                          style: AppTextStyles.display(
                            size: fontSize,
                            weight: FontWeight.w300,
                            color: Colors.white,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ],
            ),
          )
              .animate()
              .fadeIn(duration: 700.ms, delay: (delay * 120).ms)
              .scale(begin: const Offset(0.7, 0.7), end: const Offset(1, 1),
                     curve: Curves.elasticOut),

          const SizedBox(height: 12),
          Text(
            label.toUpperCase(),
            style: AppTextStyles.label,
          ),
          Text(
            labelP,
            style: AppTextStyles.punjabi(
                size: 11, color: AppColors.gold.withValues(alpha: 0.45)),
          ),
        ],
      ),
    );
  }
}

class _RingPainter extends CustomPainter {
  const _RingPainter({
    required this.progress,
    required this.bgColor,
    required this.fgGradient,
  });

  final double progress;
  final Color bgColor;
  final LinearGradient fgGradient;

  @override
  void paint(Canvas canvas, Size size) {
    final cx = size.width / 2;
    final cy = size.height / 2;
    final r = size.width / 2 - 4;
    const sw = 3.0;

    canvas.drawArc(
      Rect.fromCircle(center: Offset(cx, cy), radius: r),
      -pi / 2, 2 * pi, false,
      Paint()
        ..color = bgColor
        ..style = PaintingStyle.stroke
        ..strokeWidth = sw
        ..strokeCap = StrokeCap.round,
    );

    final rect = Rect.fromCircle(center: Offset(cx, cy), radius: r);
    final shader = fgGradient.createShader(rect);
    canvas.drawArc(
      rect,
      -pi / 2, 2 * pi * progress, false,
      Paint()
        ..shader = shader
        ..style = PaintingStyle.stroke
        ..strokeWidth = sw
        ..strokeCap = StrokeCap.round,
    );
  }

  @override
  bool shouldRepaint(_RingPainter old) => old.progress != progress;
}
