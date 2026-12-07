import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../core/constants/app_colors.dart';
import '../../core/constants/app_text_styles.dart';

class SectionHeader extends StatelessWidget {
  const SectionHeader({
    super.key,
    required this.title,
    this.punjabi,
    this.subtitle,
    this.centerAlign = true,
  });

  final String title;
  final String? punjabi;
  final String? subtitle;
  final bool centerAlign;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: centerAlign ? CrossAxisAlignment.center : CrossAxisAlignment.start,
      children: [
        if (punjabi != null) ...[
          Text(
            punjabi!,
            style: AppTextStyles.punjabi(
              size: 13,
              color: AppColors.gold.withValues(alpha: 0.7),
              letterSpacing: 3,
            ),
            textAlign: centerAlign ? TextAlign.center : TextAlign.start,
          )
              .animate()
              .fadeIn(duration: 700.ms)
              .slideY(begin: 0.3, end: 0),
          const SizedBox(height: 8),
        ],

        ShaderMask(
          shaderCallback: (bounds) => AppColors.goldGradient.createShader(bounds),
          child: Text(
            title,
            style: AppTextStyles.sectionTitle.copyWith(color: Colors.white),
            textAlign: centerAlign ? TextAlign.center : TextAlign.start,
          ),
        )
            .animate()
            .fadeIn(duration: 800.ms, delay: 100.ms)
            .slideY(begin: 0.3, end: 0),

        const SizedBox(height: 16),

        _OrnamentalDivider(centered: centerAlign)
            .animate()
            .fadeIn(duration: 600.ms, delay: 250.ms)
            .scaleX(begin: 0, end: 1),

        if (subtitle != null) ...[
          const SizedBox(height: 20),
          Text(
            subtitle!,
            style: AppTextStyles.body.copyWith(
              fontSize: 15,
              height: 1.7,
              color: AppColors.textMuted,
            ),
            textAlign: centerAlign ? TextAlign.center : TextAlign.start,
          )
              .animate()
              .fadeIn(duration: 700.ms, delay: 350.ms),
        ],
      ],
    );
  }
}

class _OrnamentalDivider extends StatelessWidget {
  const _OrnamentalDivider({required this.centered});
  final bool centered;

  @override
  Widget build(BuildContext context) {
    final line = Container(
      width: 80,
      height: 1,
      decoration: BoxDecoration(
        gradient: LinearGradient(
          colors: [Colors.transparent, AppColors.gold.withValues(alpha: 0.6), Colors.transparent],
        ),
      ),
    );

    if (!centered) {
      return Row(mainAxisSize: MainAxisSize.min, children: [line]);
    }

    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        line,
        const SizedBox(width: 12),
        Text('✦', style: TextStyle(color: AppColors.gold, fontSize: 10)),
        const SizedBox(width: 12),
        line,
      ],
    );
  }
}
