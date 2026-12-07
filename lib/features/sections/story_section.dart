import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:visibility_detector/visibility_detector.dart';
import '../../core/constants/app_colors.dart';
import '../../core/constants/app_text_styles.dart';
import '../../core/constants/wedding_data.dart';
import '../../shared/widgets/glass_card.dart';
import '../../shared/widgets/section_header.dart';

class StorySection extends StatelessWidget {
  const StorySection({super.key});

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).size.width < 768;
    return _SectionPadding(
      child: Column(
        children: [
          const SectionHeader(
            punjabi: 'ਸਾਡੀ ਕਹਾਣੀ',
            title: 'Our Story',
            subtitle: 'A love story written by Waheguru — two souls destined to find each other.',
          ),
          const SizedBox(height: 56),
          for (int i = 0; i < kStoryChapters.length; i++)
            _StoryCard(chapter: kStoryChapters[i], index: i, isMobile: isMobile),
        ],
      ),
    );
  }
}

class _StoryCard extends StatefulWidget {
  const _StoryCard({
    required this.chapter,
    required this.index,
    required this.isMobile,
  });
  final StoryChapter chapter;
  final int index;
  final bool isMobile;

  @override
  State<_StoryCard> createState() => _StoryCardState();
}

class _StoryCardState extends State<_StoryCard> {
  bool _visible = false;
  bool _animated = false;

  @override
  Widget build(BuildContext context) {
    final isLeft = widget.index.isEven;

    return VisibilityDetector(
      key: Key('story-${widget.index}'),
      onVisibilityChanged: (info) {
        if (info.visibleFraction > 0.2 && !_animated) {
          setState(() { _visible = true; _animated = true; });
        }
      },
      child: Padding(
        padding: const EdgeInsets.only(bottom: 32),
        child: AnimatedOpacity(
          duration: 700.ms,
          opacity: _visible ? 1 : 0,
          child: AnimatedSlide(
            duration: 700.ms,
            offset: _visible ? Offset.zero : Offset(isLeft ? -0.1 : 0.1, 0),
            curve: Curves.easeOut,
            child: widget.isMobile
                ? _mobileCard()
                : _desktopRow(isLeft),
          ),
        ),
      ),
    );
  }

  Widget _mobileCard() => GlassCard(
    padding: const EdgeInsets.all(20),
    borderRadius: 18,
    child: Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(widget.chapter.icon, style: const TextStyle(fontSize: 28)),
        const SizedBox(width: 16),
        Expanded(child: _CardContent(chapter: widget.chapter)),
      ],
    ),
  );

  Widget _desktopRow(bool isLeft) {
    final card = Expanded(
      child: GlassCard(
        borderRadius: 20,
        child: _CardContent(chapter: widget.chapter),
      ),
    );
    final year = Expanded(
      child: Center(
        child: ShaderMask(
          shaderCallback: (b) => AppColors.goldGradient.createShader(b),
          child: Text(
            widget.chapter.year,
            style: AppTextStyles.display(
              size: 72,
              weight: FontWeight.w200,
              color: Colors.white,
            ),
          ),
        ),
      ),
    );
    final node = _TimelineNode(icon: widget.chapter.icon);

    return Row(
      crossAxisAlignment: CrossAxisAlignment.center,
      children: isLeft
          ? [card, const SizedBox(width: 24), node, const SizedBox(width: 24), year]
          : [year, const SizedBox(width: 24), node, const SizedBox(width: 24), card],
    );
  }
}

class _TimelineNode extends StatelessWidget {
  const _TimelineNode({required this.icon});
  final String icon;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 52,
      height: 52,
      decoration: BoxDecoration(
        shape: BoxShape.circle,
        color: AppColors.bgSecondary,
        border: Border.all(color: AppColors.gold.withValues(alpha: 0.45), width: 1.5),
        boxShadow: [
          BoxShadow(
            color: AppColors.gold.withValues(alpha: 0.2),
            blurRadius: 16,
          ),
        ],
      ),
      child: Center(child: Text(icon, style: const TextStyle(fontSize: 22))),
    );
  }
}

class _CardContent extends StatelessWidget {
  const _CardContent({required this.chapter});
  final StoryChapter chapter;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          chapter.year,
          style: AppTextStyles.label.copyWith(
            color: AppColors.gold.withValues(alpha: 0.8),
          ),
        ),
        const SizedBox(height: 6),
        Text(chapter.title,
            style: AppTextStyles.cardTitle.copyWith(color: AppColors.textPrimary)),
        const SizedBox(height: 10),
        Text(chapter.description, style: AppTextStyles.body.copyWith(height: 1.7)),
      ],
    );
  }
}

class _SectionPadding extends StatelessWidget {
  const _SectionPadding({required this.child});
  final Widget child;

  @override
  Widget build(BuildContext context) {
    final h = MediaQuery.of(context).size.width < 600 ? 64.0 : 100.0;
    final v = MediaQuery.of(context).size.width < 600 ? 24.0 : 60.0;
    return Padding(
      padding: EdgeInsets.symmetric(vertical: h, horizontal: v),
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 900),
        child: Center(child: child),
      ),
    );
  }
}
