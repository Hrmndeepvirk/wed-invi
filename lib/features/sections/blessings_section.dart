import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:get/get.dart';
import '../../controllers/blessings_controller.dart';
import '../../core/constants/app_colors.dart';
import '../../core/constants/app_text_styles.dart';
import '../../core/constants/wedding_data.dart';
import '../../shared/widgets/section_header.dart';

class BlessingsSection extends StatelessWidget {
  const BlessingsSection({super.key});

  @override
  Widget build(BuildContext context) {
    final ctrl = Get.find<BlessingsController>();
    final isMobile = MediaQuery.of(context).size.width < 768;

    return Container(
      padding: EdgeInsets.symmetric(vertical: 80, horizontal: isMobile ? 20 : 60),
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [AppColors.bgPrimary, AppColors.bgSecondary, AppColors.bgPrimary],
        ),
      ),
      child: Column(
        children: [
          const SectionHeader(
            punjabi: 'ਵਾਹਿਗੁਰੂ ਜੀ ਦੀਆਂ ਬਰਕਤਾਂ',
            title: 'Divine Blessings',
            subtitle: 'Sacred words from Sri Guru Granth Sahib Ji.',
          ),
          const SizedBox(height: 48),

          ShaderMask(
            shaderCallback: (b) => AppColors.goldGradient.createShader(b),
            child: Text(
              'ੴ',
              style: TextStyle(
                fontFamily: 'NotoSerifGurmukhi',
                fontSize: isMobile ? 80 : 120,
                color: Colors.white,
              ),
            ),
          )
              .animate(onPlay: (c) => c.repeat(reverse: true))
              .custom(duration: 3000.ms, builder: (_, v, child) {
            return Opacity(
              opacity: 0.5 + v * 0.5,
              child: child,
            );
          }),

          const SizedBox(height: 32),

          ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 720),
            child: Obx(() {
              final blessing = kBlessings[ctrl.currentIndex.value];
              return AnimatedSwitcher(
                duration: 800.ms,
                transitionBuilder: (child, anim) => FadeTransition(
                  opacity: anim,
                  child: SlideTransition(
                    position: Tween<Offset>(
                      begin: const Offset(0.05, 0),
                      end: Offset.zero,
                    ).animate(anim),
                    child: child,
                  ),
                ),
                child: _BlessingCard(
                  key: ValueKey(ctrl.currentIndex.value),
                  blessing: blessing,
                  isMobile: isMobile,
                ),
              );
            }),
          ),

          const SizedBox(height: 24),

          Obx(() => Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              for (int i = 0; i < kBlessings.length; i++)
                GestureDetector(
                  onTap: () => ctrl.goTo(i),
                  child: AnimatedContainer(
                    duration: 300.ms,
                    width: i == ctrl.currentIndex.value ? 24 : 7,
                    height: 7,
                    margin: const EdgeInsets.symmetric(horizontal: 3),
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(4),
                      color: i == ctrl.currentIndex.value
                          ? AppColors.gold
                          : AppColors.gold.withValues(alpha: 0.25),
                    ),
                  ),
                ),
            ],
          )),

          const SizedBox(height: 16),

          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              _NavButton(
                icon: Icons.arrow_back_ios_rounded,
                onTap: () => ctrl.prev(),
              ),
              const SizedBox(width: 16),
              _NavButton(
                icon: Icons.arrow_forward_ios_rounded,
                onTap: () => ctrl.next(),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _BlessingCard extends StatelessWidget {
  const _BlessingCard({super.key, required this.blessing, required this.isMobile});
  final Blessing blessing;
  final bool isMobile;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(32),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.85),
        borderRadius: BorderRadius.circular(24),
        border: Border.all(color: AppColors.gold.withValues(alpha: 0.3)),
        boxShadow: [
          BoxShadow(
            color: AppColors.gold.withValues(alpha: 0.12),
            blurRadius: 40,
            offset: const Offset(0, 12),
          ),
        ],
      ),
      child: Column(
        children: [
          Text(
            blessing.gurmukhi,
            style: AppTextStyles.punjabi(
              size: isMobile ? 16 : 22,
              color: AppColors.textPrimary,
            ),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 16),

          Container(
            width: 60,
            height: 1,
            decoration: BoxDecoration(
              gradient: LinearGradient(
                colors: [Colors.transparent, AppColors.gold.withValues(alpha: 0.5), Colors.transparent],
              ),
            ),
          ),
          const SizedBox(height: 16),

          Text(
            blessing.transliteration,
            style: AppTextStyles.display(
              size: 13,
              style: FontStyle.italic,
              color: AppColors.textGold,
              letterSpacing: 0.5,
            ),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 12),

          Text(
            '"${blessing.translation}"',
            style: AppTextStyles.display(
              size: isMobile ? 16 : 20,
              weight: FontWeight.w300,
              color: AppColors.textSecondary,
              style: FontStyle.italic,
            ),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 16),

          Text(
            '— ${blessing.source}',
            style: AppTextStyles.label.copyWith(color: AppColors.gold.withValues(alpha: 0.6)),
            textAlign: TextAlign.center,
          ),
        ],
      ),
    );
  }
}

class _NavButton extends StatelessWidget {
  const _NavButton({required this.icon, required this.onTap});
  final IconData icon;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        width: 40,
        height: 40,
        decoration: BoxDecoration(
          shape: BoxShape.circle,
          color: Colors.white.withValues(alpha: 0.8),
          border: Border.all(color: AppColors.gold.withValues(alpha: 0.3)),
          boxShadow: [
            BoxShadow(color: AppColors.gold.withValues(alpha: 0.1), blurRadius: 12),
          ],
        ),
        child: Icon(icon, size: 16, color: AppColors.goldDark),
      ),
    );
  }
}
