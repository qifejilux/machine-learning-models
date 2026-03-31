from pkg_resources import Requirement, working_set
import setuptools

setuptools.setup(
    name='machine-learning-models',
    version='1.0.0',
    packages=setuptools.find_packages(),
    install_requires=[
        'numpy>=1.20.0',
        'pandas>=1.3.0',
        'scikit-learn>=1.0.2',
        'tensorflow>=2.5.0',
        'keras>=2.6.0'
    ],
    extras_require={
        'dev': [
            'pytest>=6.2.4',
            'flake8>=3.9.2',
            'black>=20.8b1',
            'pre-commit>=2.17.0'
        ]
    },
    author='Your Name',
    author_email='your.email@example.com',
    description='Machine Learning Models',
    long_description='''This package contains machine learning models for various tasks.
It provides high-quality, well-documented code for common machine learning tasks.''',
    long_description_content_type='text/markdown',
    url='https://github.com/your-username/machine-learning-models',
    license='MIT',
    classifiers=[
        'Development Status :: 5 - Production/Stable',
        'Intended Audience :: Developers',
        'License :: OSI Approved :: MIT License',
        'Programming Language :: Python :: 3',
        'Programming Language :: Python :: 3.8',
        'Programming Language :: Python :: 3.9',
        'Programming Language :: Python :: 3.10'
    ]
)