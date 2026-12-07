import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:visibility_detector/visibility_detector.dart';
import '../../core/constants/app_colors.dart';
import '../../core/constants/app_text_styles.dart';
import '../../core/constants/wedding_data.dart';
import '../../shared/widgets/section_header.dart';

class FamilySection extends StatelessWidget {
  const FamilySection({super.key});

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).size.width < 768;
    return Padding(
      padding: EdgeInsets.symmetric(vertical: 80, horizontal: isMobile ? 20 : 60),
      child: Column(
        children: [
          const SectionHeader(
            punjabi: 'ਸਾਡੇ ਪਰਿਵਾਰ',
            title: 'Our Families',
            subtitle: 'Two families joined by love, united by Waheguru\'s blessings.',
          ),
          const SizedBox(height: 48),

          isMobile
              ? Column(
                  children: [
                    _FamilyColumn(label: 'Groom\'s Family', labelPunjabi: 'ਦੁਲਹੇ ਦਾ ਪਰਿਵਾਰ', members: kGroomFamily, index: 0),
                    const SizedBox(height: 24),
                    _FamilyColumn(label: 'Bride\'s Family', labelPunjabi: 'ਦੁਲਹਨ ਦਾ ਪਰਿਵਾਰ', members: kBrideFamily, index: 1),
                  ],
                )
              : Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Expanded(child: _FamilyColumn(label: 'Groom\'s Family', labelPunjabi: 'ਦੁਲਹੇ ਦਾ ਪਰਿਵਾਰ', members: kGroomFamily, index: 0)),
                    Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 20),
                      child: Column(
                        children: [
                          Container(
                            width: 1,
                            height: 240,
                            decoration: BoxDecoration(
                              gradient: LinearGradient(
                                begin: Alignment.topCenter,
                                end: Alignment.bottomCenter,
                                colors: [
                                  Colors.transparent,
                                  AppColors.gold.withValues(alpha: 0.4),
                                  Colors.transparent,
                                ],
                              ),
                            ),
                          ),
                          const SizedBox(height: 12),
                          Text('♡', style: TextStyle(color: AppColors.roseGold, fontSize: 20)),
                        ],
                      ),
                    ),
                    Expanded(child: _FamilyColumn(label: 'Bride\'s Family', labelPunjabi: 'ਦੁਲਹਨ ਦਾ ਪਰਿਵਾਰ', members: kBrideFamily, index: 1)),
                  ],
                ),
        ],
      ),
    );
  }
}

class _FamilyColumn extends StatelessWidget {
  const _FamilyColumn({
    required this.label,
    required this.labelPunjabi,
    required this.members,
    required this.index,
  });

  final String label, labelPunjabi;
  final List<FamilyMember> members;
  final int index;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.center,
      children: [
        Column(
          children: [
            ShaderMask(
              shaderCallback: (b) => AppColors.goldGradient.createShader(b),
              child: Text(label,
                  style: AppTextStyles.display(size: 22, weight: FontWeight.w400, color: Colors.white)),
            ),
            Text(labelPunjabi,
                style: AppTextStyles.punjabi(size: 11, color: AppColors.gold.withValues(alpha: 0.5))),
          ],
        ),
        const SizedBox(height: 20),

        ...members.asMap().entries.map((e) => _MemberCard(
          member: e.value,
          animDelay: (index * 200 + e.key * 80).ms,
        )),
      ],
    );
  }
}

class _MemberCard extends StatefulWidget {
  const _MemberCard({required this.member, required this.animDelay});
  final FamilyMember member;
  final Duration animDelay;

  @override
  State<_MemberCard> createState() => _MemberCardState();
}

class _MemberCardState extends State<_MemberCard> {
  bool _visible = false;
  bool _animated = false;

  @override
  Widget build(BuildContext context) {
    final m = widget.member;
    return VisibilityDetector(
      key: Key('family-${m.name}'),
      onVisibilityChanged: (info) {
        if (info.visibleFraction > 0.1 && !_animated) {
          setState(() { _visible = true; _animated = true; });
        }
      },
      child: Padding(
        padding: const EdgeInsets.only(bottom: 10),
        child: AnimatedOpacity(
          duration: 500.ms,
          opacity: _visible ? 1 : 0,
          child: AnimatedSlide(
            duration: 500.ms,
            offset: _visible ? Offset.zero : const Offset(0, 0.1),
            curve: Curves.easeOut,
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
              decoration: BoxDecoration(
                color: m.isDeceased
                    ? AppColors.bgTertiary.withValues(alpha: 0.7)
                    : Colors.white.withValues(alpha: 0.75),
                borderRadius: BorderRadius.circular(14),
                border: Border.all(
                  color: m.isDeceased
                      ? AppColors.gold.withValues(alpha: 0.15)
                      : AppColors.gold.withValues(alpha: 0.25),
                ),
              ),
              child: Row(
                children: [
                  Container(
                    width: 42,
                    height: 42,
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      gradient: m.isDeceased
                          ? LinearGradient(colors: [AppColors.bgTertiary, AppColors.bgSecondary])
                          : AppColors.goldGradient,
                    ),
                    child: Center(
                      child: Text(
                        m.name[0],
                        style: AppTextStyles.display(
                          size: 18,
                          weight: FontWeight.w400,
                          color: m.isDeceased ? AppColors.textMuted : const Color(0xFF1a0e03),
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),

                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Expanded(
                              child: Text(
                                m.name,
                                style: AppTextStyles.ui(
                                  size: 13,
                                  weight: FontWeight.w500,
                                  color: m.isDeceased ? AppColors.textMuted : AppColors.textPrimary,
                                ),
                              ),
                            ),
                            if (m.isDeceased)
                              Text('✦', style: TextStyle(color: AppColors.gold.withValues(alpha: 0.5), fontSize: 10)),
                          ],
                        ),
                        Text(
                          m.relation,
                          style: AppTextStyles.ui(size: 11, color: AppColors.textGold),
                        ),
                        if (m.namePunjabi != null)
                          Text(m.namePunjabi!, style: AppTextStyles.punjabi(size: 10, color: AppColors.gold.withValues(alpha: 0.45))),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
