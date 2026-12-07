import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:get/get.dart';
import '../../core/constants/app_colors.dart';
import '../../core/constants/app_text_styles.dart';
import '../../core/constants/wedding_data.dart';

class FooterSection extends StatelessWidget {
  const FooterSection({super.key});

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).size.width < 600;

    return Container(
      padding: EdgeInsets.symmetric(vertical: 60, horizontal: isMobile ? 24 : 80),
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [AppColors.bgPrimary, AppColors.bgSecondary],
        ),
        border: Border(
          top: BorderSide(color: AppColors.gold.withValues(alpha: 0.15)),
        ),
      ),
      child: Column(
        children: [
          ShaderMask(
            shaderCallback: (b) => AppColors.goldGradient.createShader(b),
            child: Text(
              'ੴ',
              style: TextStyle(
                fontFamily: 'NotoSerifGurmukhi',
                fontSize: isMobile ? 56 : 72,
                color: Colors.white,
              ),
            ),
          )
              .animate(onPlay: (c) => c.repeat(reverse: true))
              .custom(duration: 3200.ms, builder: (_, v, child) {
            return Opacity(opacity: 0.55 + v * 0.45, child: child);
          }),

          const SizedBox(height: 20),

          ShaderMask(
            shaderCallback: (b) => AppColors.goldGradient.createShader(b),
            child: Text(
              '${WeddingConfig.brideName}  ♡  ${WeddingConfig.groomName}',
              style: AppTextStyles.script(size: isMobile ? 28 : 40, color: Colors.white),
              textAlign: TextAlign.center,
            ),
          ),
          const SizedBox(height: 8),

          Text(
            WeddingConfig.weddingDateStr,
            style: AppTextStyles.display(size: 14, color: AppColors.textMuted, letterSpacing: 2),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 4),
          Text(
            WeddingConfig.ceremonyVenue,
            style: AppTextStyles.ui(size: 12, color: AppColors.textMuted),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 20),

          Container(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 8),
            decoration: BoxDecoration(
              color: AppColors.gold.withValues(alpha: 0.08),
              borderRadius: BorderRadius.circular(100),
              border: Border.all(color: AppColors.gold.withValues(alpha: 0.2)),
            ),
            child: Text(
              WeddingConfig.hashtag,
              style: AppTextStyles.ui(
                  size: 13, weight: FontWeight.w500, color: AppColors.textGold, letterSpacing: 1),
            ),
          ),

          const SizedBox(height: 32),

          Container(
            width: 80,
            height: 1,
            decoration: BoxDecoration(
              gradient: LinearGradient(
                colors: [
                  Colors.transparent,
                  AppColors.gold.withValues(alpha: 0.4),
                  Colors.transparent,
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),

          Text(
            'Made with ❤️ and Waheguru\'s blessings',
            style: AppTextStyles.ui(size: 11, color: AppColors.textMuted.withValues(alpha: 0.6)),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 8),

          GestureDetector(
            onTap: () => Get.toNamed('/admin'),
            child: Text(
              '⚙',
              style: TextStyle(
                fontSize: 14,
                color: AppColors.textMuted.withValues(alpha: 0.18),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
